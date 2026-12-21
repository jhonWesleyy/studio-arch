import { createRoot } from "@react-three/fiber";
import {
  AmbientLight,
  BoxGeometry,
  CircleGeometry,
  DirectionalLight,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from "three";
import { readToken } from "@/lib/design-tokens/read-token";
import { sampleMethodVolume } from "../scenes/method-volume";

export async function mountMethodScene(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  steps: number,
) {
  const renderer = new WebGLRenderer({ canvas, context });
  const root = createRoot(canvas);
  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 0.8, 0.1, 40);
  // Cerca de 30° acima do horizonte e 40° em relação à fachada.
  camera.position.set(6, 5, 7);
  camera.lookAt(0, 0.85, 0);
  const box = new BoxGeometry();
  const circle = new CircleGeometry(1, 48);
  const materials = {
    mass: new MeshLambertMaterial({ color: readToken("color.surface.canvas") }),
    slab: new MeshLambertMaterial({ color: readToken("color.surface.raised") }),
  };
  const shadow = new MeshBasicMaterial({
    color: readToken("color.text.primary"),
    transparent: true,
    opacity: 0.035,
    depthWrite: false,
  });
  const fill = 1;
  const light = new DirectionalLight(undefined, (Math.PI - fill) * Math.SQRT2);
  light.position.set(-4, Math.hypot(4, 4), 4);
  scene.add(light, new AmbientLight(undefined, fill));

  // Contato fixo derivado da pegada. Os discos sobrepostos suavizam a borda sem textura nem shader próprio.
  [1, 0.94, 0.88, 0.82, 0.76].forEach((scale, index) => {
    const layer = new Mesh(circle, shadow);
    layer.position.y = -0.01 - index * 0.001;
    layer.rotation.x = -Math.PI / 2;
    layer.scale.set(3.4 * scale, 2.35 * scale, 1);
    scene.add(layer);
  });

  const meshes = new Map<string, Mesh>();
  function pose(progress: number) {
    for (const { id, material, position, size } of sampleMethodVolume(steps, progress) ?? []) {
      let mesh = meshes.get(id);
      if (!mesh) {
        mesh = new Mesh(box, materials[material]);
        meshes.set(id, mesh);
        scene.add(mesh);
      }
      mesh.position.set(...position);
      mesh.scale.set(...size);
      mesh.visible = size.every((dimension) => dimension > 0);
    }
  }

  function dispose() {
    root.unmount();
    scene.clear();
    box.dispose();
    circle.dispose();
    materials.mass.dispose();
    materials.slab.dispose();
    shadow.dispose();
    renderer.dispose();
  }

  let width = canvas.clientWidth;
  let height = canvas.clientHeight;
  try {
    await root.configure({
      gl: renderer,
      scene,
      camera,
      frameloop: "never",
      flat: true,
      dpr: [1, 1.5],
      size: { width, height, top: 0, left: 0 },
    });
    // O estado final contém todos os materiais que precisarão estar compilados.
    pose(1);
    await renderer.compileAsync(scene, camera);
    const store = root.render(null);

    return {
      draw(progress: number) {
        if (canvas.clientWidth !== width || canvas.clientHeight !== height) {
          width = canvas.clientWidth;
          height = canvas.clientHeight;
          if (!width || !height) return;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height, false);
        }
        pose(progress);
        // O root nunca programa um laço. Cada quadro é solicitado pela feature.
        store.getState().advance(performance.now(), false);
      },
      dispose,
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
