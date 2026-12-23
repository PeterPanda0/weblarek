import { Component } from "./Component";

export abstract class Form<T> extends Component<T> {
    protected _submit: HTMLButtonElement | null;
    protected _errors: HTMLElement | null;
    protected _inputs: HTMLInputElement[];

    constructor(container: HTMLElement, actions?: Record<string, Function>) {
        super(container);

        this._submit = container.querySelector('button[type="submit"]');
        this._errors = container.querySelector(".form__errors");
        this._inputs = Array.from(container.querySelectorAll(".form__input"));

        this._inputs.forEach((input) => {
            input.addEventListener("input", () => {
                if (actions?.onChange) {
                    actions.onChange({ field: input.name, value: input.value });
                }
            });
        });

        container.addEventListener("submit", (e) => {
            e.preventDefault();
            if (actions?.onSubmit) {
                actions.onSubmit();
            }
        });
    }

    set valid(value: boolean) {
        if (this._submit) {
            this._submit.disabled = !value;
        }
    }

    set errors(value: string) {
        if (this._errors) {
            this._errors.textContent = value;
        }
    }

    protected getInputValue(name: string): string {
        const input = this._inputs.find((i) => i.name === name);
        return input ? input.value : "";
    }

    protected setInputValue(name: string, value: string): void {
        const input = this._inputs.find((i) => i.name === name);
        if (input) {
            input.value = value;
        }
    }

    protected clearInputs(): void {
        this._inputs.forEach((input) => {
            input.value = "";
        });
    }
}
