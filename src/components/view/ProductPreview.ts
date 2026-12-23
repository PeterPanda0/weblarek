import { ProductCardBase } from "../base/ProductCardBase";
import { IProduct } from "../../types";

export class ProductPreview extends ProductCardBase<IProduct> {
    protected _description: HTMLElement | null;
    protected _button: HTMLButtonElement | null;

    constructor(container: HTMLElement, actions?: Record<string, Function>) {
        super(container, actions);

        this._description = container.querySelector(".card__text");
        this._button = container.querySelector(".card__button");

        if (this._button) {
            this._button.addEventListener("click", () => {
                if (actions?.onClickButton) {
                    actions.onClickButton();
                }
            });
        }
    }

    set description(value: string) {
        if (this._description) {
            this._description.textContent = value;
        }
    }

    set buttonText(value: string) {
        if (this._button) {
            this._button.textContent = value;
        }
    }

    set buttonDisabled(value: boolean) {
        if (this._button) {
            this._button.disabled = value;
        }
    }
}
