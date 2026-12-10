//import * as vue from "vue";
import p5 from "p5";

function game(p) {
  p.setup = function () {
    const canvas = p.createCanvas(window.innerWidth, window.innerHeight);
    canvas.parent("game");
  };

  p.draw = function () {
    p.background(100);
    p.circle(p.mouseX, p.mouseY, 50);
  };
}

new p5(game);
