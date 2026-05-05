import "@workspace/styles";
import "./page.scss";

const root = document.querySelector<HTMLHeadingElement>("h1");

if (root) {
  root.dataset.ready = "true";
}
