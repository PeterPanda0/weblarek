import { Component } from "../base/Component";

export class Basket extends Component<{ items: HTMLElement[]; total: number }> {
    protected _list: HTMLElement | null;
    protected _button: HTMLButtonElement | null;
    protected _total: HTMLElement | null;

    constructor(container: HTMLElement, actions?: Record<string, Function>) {
        super(container);

        this._list = container.querySelector(".basket__list");
        this._button = container.querySelector(".basket__button");
        this._total = container.querySelector(".basket__price");

        if (this._button) {
            this._button.disabled = true;
            this._button.addEventListener("click", () => {
                if (actions?.onClick) {
                    actions.onClick();
                }
            });
        }
    }

    set items(value: HTMLElement[]) {
        if (this._list) {
            if (value.length === 0) {
                if (this._button) this._button.disabled = true;
                if (this._total) this._total.textContent = "0 синапсов";

                const emptyMessage = document.createElement("li");
                emptyMessage.className = "basket__item";
                emptyMessage.textContent = "Корзина пуста";
                this._list.replaceChildren(emptyMessage);
                return;
            }
            if (this._button) this._button.disabled = false;
            this._list.replaceChildren(...value);
        }
    }

    set total(value: number) {
        if (this._total) {
            this._total.textContent = `${value} синапсов`;
        }
    }
}
