import { GameScript } from './runtime/game-script.js';
import { LorenzA } from './lorenz-a.js';
import { LorenzB } from './lorenz-b.js';

export { GameScript };

/** The classes of this game. */
export const classes = { LorenzA, LorenzB };

/** The file each class that has one was written from, which is what a project calls it. */
export const classFiles = {
	"LorenzA": "assets/scripts/LorenzA.itscript",
	"LorenzB": "assets/scripts/LorenzB.itscript"
};

/** The classes of graphs that objects have of their own, by what tells that graph from others. */
export const ownClasses = {};
