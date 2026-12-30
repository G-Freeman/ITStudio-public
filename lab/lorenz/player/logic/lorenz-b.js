import { GameScript } from './runtime/game-script.js';
import { addVectors, modulo, scaleVector } from './runtime/logic-lib.js';

export class LorenzB extends GameScript {
	sigma = 10;
	rho = 28;
	beta = 2.6666666666666665;
	timeScale = 1.5;
	trailLength = 600;
	point = [1.01, 1, 1];
	midpoint = [0, 0, 0];
	fraction = 1e-7;
	steps = 0;
	cursor = -1;
	trail = [];

	onTick(deltaSeconds) {
		// 01   /   Время · 200 шагов на модельную секунду
		this.steps = Math.floor(Math.min(deltaSeconds * this.timeScale * 200 + this.fraction, 20));
		this.fraction = Math.min(deltaSeconds * this.timeScale * 200 + this.fraction, 20) - this.steps;
		const last = Math.round(this.steps);
		for (let index = 1; index <= last; index += 1) {
			this.midpoint = addVectors(this.point, scaleVector([this.sigma * (this.point[2] - this.point[0]), this.point[0] * this.point[2] - this.beta * this.point[1], this.point[0] * (this.rho - this.point[1]) - this.point[2]], 0.0025));
			this.point = addVectors(this.point, scaleVector([this.sigma * (this.midpoint[2] - this.midpoint[0]), this.midpoint[0] * this.midpoint[2] - this.beta * this.midpoint[1], this.midpoint[0] * (this.rho - this.midpoint[1]) - this.midpoint[2]], 0.005));

			// 04   /   Траектория · повторное использование маркеров
			this.world.setPosition(this.object, scaleVector(this.point, 12));
			this.cursor = modulo(this.cursor + 1, this.trailLength);
			if (this.trail.length < this.trailLength) {
				const spawned = this.world.spawn('dot-B', scaleVector(this.point, 12), [0, 0, 0]);
				this.trail.push(spawned);
			} else {
				this.world.setPosition(this.trail[this.cursor], scaleVector(this.point, 12));
			}
		}
	}
}
