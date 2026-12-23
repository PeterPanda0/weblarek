import { Card } from "../base/Card";
import { IProduct } from "../../types";

export class BasketItem extends Card<IProduct> {
    protected _index: HTMLElement | null;
    protected _deleteButton: HTMLButtonElement | null;

    constructor(container: HTMLElement, actions?: Record<string, Function>) {
        super(container, actions);

        this._index = container.querySelector(".basket__item-index");
        this._deleteButton = container.querySelector(".basket__item-delete");

        if (this._deleteButton) {
            this._deleteButton.addEventListener("click", () => {
                if (actions?.onClickDelete) {
                    actions.onClickDelete();
                }
            });
        }
    }

    set index(value: number) {
        if (this._index) {
            this._index.textContent = String(value);
        }
    }
}
