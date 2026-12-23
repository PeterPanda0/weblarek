import { Form } from "../base/Form";
import { TPayment } from "../../types";

export class OrderForm extends Form<{
    payment: TPayment | "";
    address: string;
}> {
    protected _paymentButtons: NodeListOf<HTMLButtonElement>;

    constructor(container: HTMLElement, actions?: Record<string, Function>) {
        super(container, actions);

        this._paymentButtons = container.querySelectorAll(
            ".order__buttons button",
        );

        this._paymentButtons.forEach((button) => {
            button.addEventListener("click", () => {
                if (actions?.onChange) {
                    actions.onChange({ field: "payment", value: button.name });
                }
            });
        });
    }

    set payment(value: TPayment | "") {
        this._paymentButtons.forEach((button) => {
            button.classList.toggle("button_alt-active", button.name === value);
        });
    }

    set address(value: string) {
        this.setInputValue("address", value);
    }
}
