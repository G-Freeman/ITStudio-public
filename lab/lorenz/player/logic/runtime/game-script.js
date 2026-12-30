/** What every class of the game comes from: the object it runs on, the engine, and what it hands over. */
export class GameScript {
	#handlers = new Map();
	#libraries = new Map();

	constructor(object, world) {
		this.object = object;
		this.world = world;
	}

	/** A method as a value to hand over: the same each time, so that it can be taken back. */
	handler(method) {
		let bound = this.#handlers.get(method);
		if (!bound) this.#handlers.set(method, bound = method.bind(this));
		return bound;
	}

	/** The functions of a library, working for this object. */
	library(type) {
		let made = this.#libraries.get(type);
		if (!made) this.#libraries.set(type, made = new type(this.object, this.world));
		return made;
	}

	bindInputs() {}
	construct() {}
	deconstruct() {}
	onBeginPlay() {}
	onTick(deltaSeconds) {}
	onLook(deltaX, deltaY) {}
	onDestroy() {}
	onInteract(by) {}
	onHit(other) {}
	onBeginOverlap(other) {}
	onEndOverlap(other) {}
}
