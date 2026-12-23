import { Component } from "./Component";

export abstract class Card<T> extends Component<T> {
    protected _title: HTMLElement | null;
    protected _price: HTMLElement | null;

    constructor(container: HTMLElement, actions?: Record<string, Function>) {
        super(container);

        this._title = container.querySelector(".card__title");
        this._price = container.querySelector(".card__price");

        if (actions?.onClick) {
            container.addEventListener(
                "click",
                actions.onClick as EventListener,
            );
        }
    }

    set title(value: string) {
        if (this._title) {
            this._title.textContent = value;
        }
    }

    set price(value: number | null) {
        if (this._price) {
            this._price.textContent = value ? `${value} синапсов` : "Бесценно";
        }
    }
}
