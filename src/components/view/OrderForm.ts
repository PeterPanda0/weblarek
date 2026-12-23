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
                this._paymentButtons.forEach((btn) =>
                    btn.classList.remove("button_alt-active"),
                );
                button.classList.add("button_alt-active");

                if (actions?.onChange) {
                    actions.onChange({ field: "payment", value: button.name });
                }
            });
        });
    }

    set payment(value: TPayment | "") {
        this._paymentButtons.forEach((button) => {
            if (button.name === value) {
                button.classList.add("button_alt-active");
            } else {
                button.classList.remove("button_alt-active");
            }
        });
    }

    set address(value: string) {
        this.setInputValue("address", value);
    }

    clear(): void {
        this._paymentButtons.forEach((button) =>
            button.classList.remove("button_alt-active"),
        );
        this.clearInputs();
    }
}
