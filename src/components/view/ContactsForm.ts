import { Form } from "../base/Form";

export class ContactsForm extends Form<{ email: string; phone: string }> {
    constructor(container: HTMLElement, actions?: Record<string, Function>) {
        super(container, actions);
    }

    set email(value: string) {
        this.setInputValue("email", value);
    }

    set phone(value: string) {
        this.setInputValue("phone", value);
    }

    clear(): void {
        this.clearInputs();
    }
}
