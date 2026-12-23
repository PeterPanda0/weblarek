import { Card } from "./Card";
import { CDN_URL, categoryMap } from "../../utils/constants";

export abstract class ProductCardBase<T> extends Card<T> {
    protected _image: HTMLImageElement | null;
    protected _category: HTMLElement | null;

    constructor(container: HTMLElement, actions?: Record<string, Function>) {
        super(container, actions);

        this._image = container.querySelector(".card__image");
        this._category = container.querySelector(".card__category");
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

    private getCategoryClass(category: string | null): string {
        return category ? categoryMap[category] || "card__category_other" : "";
    }
}
