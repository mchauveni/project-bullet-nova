import UIElement from '../menus/UIElement.ts';

export default class UIManager {
    nextId = 0;
    UIElements: UIElement[] = [];

    incrementID(): number {
        return this.nextId++;
    }
}
