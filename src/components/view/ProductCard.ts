import { Card } from "../base/Card";
import { IProduct } from "../../types";

export class ProductCard extends Card<IProduct> {
    constructor(container: HTMLElement, actions?: Record<string, Function>) {
        super(container, actions);
    }

    set id(value: string) {
        this.container.dataset.id = value;
    }
}
