import { Font } from "./glib/letters-base";
import { ParagraphLayout } from "./glib/paragraph-layout";
import {
  AnimationLoop,
  getById,
  querySelector,
  querySelectorAll,
} from "phil-lib/client-misc";
import "./style.css";
import { assertClass, FULL_CIRCLE, RealSvgRect } from "phil-lib/misc";

function rotateColoredLights() {
  /**
   * The filter elements that control each light.
   */
  const lights = querySelectorAll(
    "#colors fePointLight",
    SVGFEPointLightElement
  );
  const periods = [10000, Math.PI * 4000, -Math.E * 4000];
  const center = 0.5;
  const radius = 0.5;
  const textParent = getById("all-text-position", SVGGElement);
  const textSize = getById("all-text-filter", SVGGElement);
  /**
   * Draw these to show where the lights are coming from.
   */
  const circles = lights.map((light) => {
    const parent = assertClass(
      light.parentElement,
      SVGFEDiffuseLightingElement
    );
    const color = parent.getAttribute("lighting-color");
    if (color === null || color === "") {
      throw new Error("wtf");
    }
    const circle = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "circle"
    );
    textParent.append(circle);
    circle.r.baseVal.value = 0.1;
    circle.style.fill = color;
    return circle;
  });
  new AnimationLoop((time) => {
    lights.forEach((light, index) => {
      const angle =
        (time / periods[index] + index / lights.length) * FULL_CIRCLE;

      const x = radius * Math.cos(angle) + center;
      const y = radius * Math.sin(angle) + center;
      light.x.baseVal = x;
      light.y.baseVal = y;
      const circle = circles[index];
      const bBox: RealSvgRect = textSize.getBBox();
      console.log(bBox);
      circle.cx.baseVal.value = x * bBox.width + bBox.x;
      circle.cy.baseVal.value = y * bBox.height + bBox.y;
    });
  });
}
rotateColoredLights();

/**
 * The idea:
 * Wavy image.
 * Each row of pixels is pushed left or right by a certain amount.
 * The entire row is pushed by the same amount.
 * A vertical line will turn into some approximation of a sine wave.
 * Create a linear gradient very similar to the current radial gradient.
 * It should do an entire period of a sine wave.
 * It will go up and down.
 * Create a <rect> in the <defs> and fill it with that gradient.
 * Create an <feImage> that references the rect.
 *   This can be configured to resize the rect.
 *   Set preserveAspectRatio to "none"
 * Create an <feTile> to repeat the <feImage>
 * This is a good place to stop and just display what we have to make sure it works.
 * Read this <feTile> instead of the feTurbulence for the amount of horizontal  displacement.
 * Use 0 for the amount of vertical displacement.
 * This should show a wavy version of the image.
 * Animate it so the offset of the tiling changes over time.  It should continuously move down.
 * Show it!
 * Now imagine a second image multiplied by the tiling.
 * It would say what parts of the screen get distorted and by how much.
 * It's size and position should be animated, too.
 *
 * Another thought:  Thinner and thicker.
 * Maybe even do this radially.
 * y= sin(x)+c*x is a wavy line that basically tracks y=x.
 * Use this as an input to the displacement.
 * So some areas will seem to grow and others to shrink.
 * Ideally the center of a circle would grow and the center and outside of the circle are fixed.
 * Things near the center of the circle grow and things near the edge shrink.
 * That might require a conical gradient.
 * That would not allow for a cirlce whre everything rotates by the same abount.
 * more like a spiral.
 * hmm.  maybe a circle is difficult or impossible.
 */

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
