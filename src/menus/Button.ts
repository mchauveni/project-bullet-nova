import UIElement from './UIElement.ts';
import type Coordinates from '../core/class/Coordinates.ts';

export default class Button extends UIElement {
    constructor(
        position: Coordinates,
        width: number,
        height: number,
        visible: boolean = true
    ) {
        super(position, width, height);
        this.visible = visible;
    }

    render(canvas: HTMLCanvasElement): void {
        const ctx = canvas.getContext('2d')!;

        ctx.rect(this.position.x, this.position.y, this.width, this.height);
        ctx.fill();
    }

    update(_: number): void {}
}
