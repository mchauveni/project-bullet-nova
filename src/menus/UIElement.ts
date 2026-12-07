import Coordinates from '../core/class/Coordinates.ts';

export default abstract class UIElement {
    protected constructor(
        position: Coordinates,
        width: number,
        height: number
    ) {
        this.position = position;
        this.width = width;
        this.height = height;
    }

    // Main variables
    position: Coordinates; // Position relative to SCREEN, not in-world coordinates
    width: number;
    height: number;

    // Display variables
    visible: boolean = true;

    // Mouse state
    hovered: boolean = false;
    clicked: boolean = false;

    // As all shit has to be ig ?
    abstract update(deltaTime: number): void;

    abstract render(canvas: HTMLCanvasElement): void;

    // Mount and unmount events
    // abstract onMount(canvas: HTMLCanvasElement, deltaTime: number): void;

    // abstract onUnmount(canvas: HTMLCanvasElement, deltaTime: number): void;
}
