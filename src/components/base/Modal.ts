import { Component } from "./Component";

export class Modal extends Component<{}> {
    protected _closeButton: HTMLButtonElement | null;
    protected _content: HTMLElement | null;

    constructor(container: HTMLElement, actions?: Record<string, Function>) {
        super(container);

        this._closeButton = container.querySelector(".modal__close");
        this._content = container.querySelector(".modal__content");

        if (this._closeButton) {
            this._closeButton.addEventListener("click", () => {
                this.close();
                if (actions?.onClose) {
                    actions.onClose();
                }
            });
        }

        container.addEventListener("click", (e) => {
            if (e.target === container) {
                this.close();
                if (actions?.onClose) {
                    actions.onClose();
                }
            }
        });
    }

    open(content: HTMLElement): void {
        if (this._content) {
            this._content.replaceChildren(content);
        }
        this.container.classList.add("modal_active");
    }

    close(): void {
        if (this._content) {
            this._content.replaceChildren();
        }
        this.container.classList.remove("modal_active");
    }
}
