import { ProductCardBase } from "../base/ProductCardBase";
import { IProduct } from "../../types";

export class ProductCard extends ProductCardBase<IProduct> {
    constructor(container: HTMLElement, actions?: Record<string, Function>) {
        super(container, actions);
    }
}
