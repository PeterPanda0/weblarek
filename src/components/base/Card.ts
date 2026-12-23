import { Component } from "./Component";
import { CDN_URL } from "../../utils/constants";

export abstract class Card<T> extends Component<T> {
    protected _title: HTMLElement | null;
    protected _image: HTMLImageElement | null;
    protected _category: HTMLElement | null;
    protected _price: HTMLElement | null;

    constructor(container: HTMLElement, actions?: Record<string, Function>) {
        super(container);

        this._title = container.querySelector(".card__title");
        this._image = container.querySelector(".card__image");
        this._category = container.querySelector(".card__category");
        this._price = container.querySelector(".card__price");

        if (actions?.onClick) {
            container.addEventListener(
                "click",
                actions.onClick as EventListener,
            );
        }
    }

    set title(value: string) {
        if (this._title) {
            this._title.textContent = value;
        }
    }

    set image(value: string) {
        if (this._image) {
            this.setImage(
                this._image,
                CDN_URL + value,
                this._title?.textContent || "",
            );
        }
    }

    set category(value: string | null) {
        if (this._category) {
            this._category.textContent = value;
            this._category.className = `card__category ${this.getCategoryClass(value)}`;
        }
    }

    set price(value: number | null) {
        if (this._price) {
            this._price.textContent = value ? `${value} синапсов` : "Бесценно";
        }
    }

    private getCategoryClass(category: string | null): string {
        const categoryMap: Record<string, string> = {
            "софт-скил": "card__category_soft",
            "хард-скил": "card__category_hard",
            кнопка: "card__category_button",
            дополнительное: "card__category_additional",
            другое: "card__category_other",
        };
        return category ? categoryMap[category] || "card__category_other" : "";
    }
}
