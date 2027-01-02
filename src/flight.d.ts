// The parts of public/flight.js that birds.ts uses. The file itself is bundled, so it has no types.

interface FlightStage {
  add(canvas: HTMLCanvasElement): void;
  size(): void;
  frame(clock: number, drawAll: boolean, hideBirds: boolean): void;
  dispose(): void;
}

interface FlightIntro {
  resize(width: number, height: number): void;
  /** Draws the intro at a time from 0 to 9.5 seconds. */
  render(time: number): void;
  dispose(): void;
}

/** A place where the flock lands: its scene name and the canvases it uses. */
interface FlightStop {
  k: string;
  e: HTMLCanvasElement[];
}

interface FlightTravel {
  /** The stops, in the order the flock visits them. */
  st: FlightStop[];
  size(): void;
  frame(clock: number, dt: number): void;
  dispose(): void;
}

interface FlightLift {
  /** How far the weight is lifted, from 0 to 1. */
  filled: number;
  step(dt: number): void;
}

interface FlightLibrary {
  /** False when the device cannot show 3D. */
  ok: boolean;
  lift: FlightLift;
  Stage: new () => FlightStage;
  Intro: new (canvas: HTMLCanvasElement, options?: { birds?: number }) => FlightIntro;
  Travel: new (canvas: HTMLCanvasElement, page: HTMLElement) => FlightTravel;
}

interface Window {
  /** Missing until flight.js has loaded. */
  Flight?: FlightLibrary;
}
