import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: CineFlix,
});

function CineFlix() {
  // Todo o site vive num único ficheiro estático: index.html na raiz do projeto
  // (também copiado para public/index.html para o preview servir em /index.html).
  return (
    <iframe
      src="/index.html"
      title="CineFlix"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        border: "none",
      }}
    />
  );
}
