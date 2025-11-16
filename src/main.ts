import { Font } from "./glib/letters-base";
import { ParagraphLayout } from "./glib/paragraph-layout";
import { getById, querySelector } from "phil-lib/client-misc";
import "./style.css";

let group = getById("fun-text", SVGGElement);
let layout = new ParagraphLayout(Font.cursive(0.75));
layout.addText("Waves are cool.");
layout
  .align()
  .getAllLetters()
  .forEach(({ translatedShape }) => {
    group.append(translatedShape.makeElement());
  });

group = getById("fun-text-big", SVGGElement);
layout = new ParagraphLayout(Font.cursive(0.75 * 2.25));
layout.addText("Waves!");
layout
  .align()
  .getAllLetters(0, 1)
  .forEach(({ translatedShape }) => {
    group.append(translatedShape.makeElement());
  });

group = getById("fun-text-flat", SVGGElement);
layout = new ParagraphLayout(Font.futuraL(0.75 * 2));
layout.addText("Waves!");
layout
  .align()
  .getAllLetters(0, 1)
  .forEach(({ translatedShape }) => {
    group.append(translatedShape.makeElement());
  });

group = getById("fun-text-flat", SVGGElement);
layout = new ParagraphLayout(Font.futuraL(0.75 * 2));
layout.addText("Waves!");
layout
  .align()
  .getAllLetters(0, 1)
  .forEach(({ translatedShape }) => {
    group.append(translatedShape.makeElement());
  });

group = getById("fun-text-fill", SVGGElement);
layout = new ParagraphLayout(Font.futuraL(0.75 * 3));
layout.addText("PDS");
layout
  .align()
  .getAllLetters(0, 1)
  .forEach(({ translatedShape }) => {
    group.append(translatedShape.makeElement());
  });

const toAnimate = querySelector(
  "#waves-2 feTurbulence",
  SVGFETurbulenceElement
);
const toJiggle = getById("fun-text-big", SVGGElement);
setInterval(() => {
  toAnimate.setAttribute("seed", Math.floor(Math.random() * 9999).toString());
  toJiggle.setAttribute("opacity", (1 + Math.random()).toString());
}, 250);
