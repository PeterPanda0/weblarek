import { IProduct } from "../../types";
import { EventEmitter } from "../base/Events";

export class Products {
    private items: IProduct[];
    private selected: IProduct | null;

    constructor(private events: EventEmitter) {
        this.items = [];
        this.selected = null;
    }

    setItems(items: IProduct[]): void {
        this.items = items;
        this.events.emit("products:changed");
    }

    getItems(): IProduct[] {
        return this.items;
    }

    getItem(id: string): IProduct | undefined {
        return this.items.find((item) => item.id === id);
    }

    setSelected(item: IProduct | null): void {
        this.selected = item;
        this.events.emit("product:selected", { product: item });
    }

    getSelected(): IProduct | null {
        return this.selected;
    }
}
