// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { axeViolations } from "@/components/fixtures/axe";

import { Grid } from "./grid";

afterEach(cleanup);

describe("Grid (design-system.md §§4.3, 5.4; DS03-04)", () => {
  it("usa as colunas responsivas dos tokens e layout.grid.gap", () => {
    const { container } = render(
      <Grid>
        <div>1</div>
        <div>2</div>
      </Grid>,
    );
    const grid = container.firstElementChild as HTMLElement;
    expect(grid.className.split(" ")).toEqual(["grid", "grid-columns-layout", "gap-grid-gap"]);
    expect(grid.children).toHaveLength(2);
  });

  it("axe sem violações", async () => {
    const { container } = render(
      <Grid>
        <p>Célula</p>
      </Grid>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
