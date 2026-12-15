// @vitest-environment jsdom
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HeaderStateProvider, useHeaderState } from "./header-state-provider";

// IntersectionObserver simulado: o teste decide quando a sentinela entra ou sai da tela.
type Callback = (entries: Array<{ isIntersecting: boolean }>) => void;
const observers: Array<{ callback: Callback; observed: Element[]; disconnected: boolean }> = [];

class FakeIntersectionObserver {
  private readonly record: (typeof observers)[number];
  constructor(callback: Callback) {
    this.record = { callback, observed: [], disconnected: false };
    observers.push(this.record);
  }
  observe(element: Element) {
    this.record.observed.push(element);
  }
  disconnect() {
    this.record.disconnected = true;
  }
}

function Consumer() {
  return <p>{useHeaderState()}</p>;
}

beforeEach(() => {
  observers.length = 0;
  vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("HeaderStateProvider (motion-architecture.md §5; MO05-02, MO05-03; IM07-50)", () => {
  it('começa em "topo" e observa só a sentinela, que fica fora da leitura', () => {
    const { container } = render(
      <HeaderStateProvider>
        <Consumer />
      </HeaderStateProvider>,
    );
    expect(screen.getByText("topo")).toBeTruthy();
    expect(observers).toHaveLength(1);
    const sentinel = container.querySelector("[data-header-sentinel]");
    expect(observers[0]?.observed).toEqual([sentinel]);
    expect(sentinel?.getAttribute("aria-hidden")).toBe("true");
  });

  it('passa a "discreto" quando a sentinela sai da tela e volta a "topo" quando entra', () => {
    render(
      <HeaderStateProvider>
        <Consumer />
      </HeaderStateProvider>,
    );
    act(() => observers[0]?.callback([{ isIntersecting: false }]));
    expect(screen.getByText("discreto")).toBeTruthy();
    act(() => observers[0]?.callback([{ isIntersecting: true }]));
    expect(screen.getByText("topo")).toBeTruthy();
  });

  it("desconecta o observador ao desmontar", () => {
    const { unmount } = render(
      <HeaderStateProvider>
        <Consumer />
      </HeaderStateProvider>,
    );
    unmount();
    expect(observers[0]?.disconnected).toBe(true);
  });

  it('sem IntersectionObserver, fica em "topo" (como sem JavaScript)', () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    render(
      <HeaderStateProvider>
        <Consumer />
      </HeaderStateProvider>,
    );
    expect(screen.getByText("topo")).toBeTruthy();
    expect(observers).toHaveLength(0);
  });

  it('fora do provider, useHeaderState devolve "topo"', () => {
    render(<Consumer />);
    expect(screen.getByText("topo")).toBeTruthy();
  });
});
