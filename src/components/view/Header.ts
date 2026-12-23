import { Component } from "../base/Component";

export class Header extends Component<{ counter: number }> {
    protected _basket: HTMLElement | null;
    protected _counter: HTMLElement | null;

    constructor(container: HTMLElement, actions?: Record<string, Function>) {
        super(container);

        this._basket = container.querySelector(".header__basket");
        this._counter = container.querySelector(".header__basket-counter");

        if (this._basket) {
            this._basket.addEventListener("click", () => {
                if (actions?.onBasketClick) {
                    actions.onBasketClick();
                }
            });
        }
    }

    set counter(value: number) {
        if (this._counter) {
            this._counter.textContent = String(value);
        }
    }
}
