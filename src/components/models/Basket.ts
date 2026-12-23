import { IProduct } from "../../types";
import { EventEmitter } from "../base/Events";

export class Basket {
    private items: IProduct[];

    constructor(private events: EventEmitter) {
        this.items = [];
    }

    getItems(): IProduct[] {
        return this.items;
    }

    addItem(item: IProduct): void {
        if (!this.has(item.id)) {
            this.items.push(item);
            this.events.emit("basket:changed");
        }
    }

    removeItem(id: string): void {
        this.items = this.items.filter((item) => item.id !== id);
        this.events.emit("basket:changed");
    }

    clear(): void {
        this.items = [];
        this.events.emit("basket:changed");
    }

    getTotalPrice(): number {
        return this.items.reduce((sum, item) => sum + (item.price ?? 0), 0);
    }

    getTotalCount(): number {
        return this.items.length;
    }

    has(id: string): boolean {
        return this.items.some((item) => item.id === id);
    }
}
