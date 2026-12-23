import { Component } from "../base/Component";

export class Success extends Component<{ total: number }> {
    protected _description: HTMLElement | null;
    protected _button: HTMLButtonElement | null;

    constructor(container: HTMLElement, actions?: Record<string, Function>) {
        super(container);

        this._description = container.querySelector(
            ".order-success__description",
        );
        this._button = container.querySelector(".order-success__close");

        if (this._button) {
            this._button.addEventListener("click", () => {
                if (actions?.onClick) {
                    actions.onClick();
                }
            });
        }
    }

    set total(value: number) {
        if (this._description) {
            this._description.textContent = `Списано ${value} синапсов`;
        }
    }
}
