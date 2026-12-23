import "./scss/styles.scss";

import { Api } from "./components/base/Api";
import { EventEmitter } from "./components/base/Events";
import { API_URL } from "./utils/constants";
import { Products } from "./components/models/Products";
import { Basket as BasketModel } from "./components/models/Basket";
import { Buyer } from "./components/models/Buyer";
import { LarekApi } from "./components/api/LarekApi";
import { Modal } from "./components/base/Modal";
import { ProductCard } from "./components/view/ProductCard";
import { ProductPreview } from "./components/view/ProductPreview";
import { BasketItem } from "./components/view/BasketItem";
import { Basket as BasketView } from "./components/view/Basket";
import { OrderForm } from "./components/view/OrderForm";
import { ContactsForm } from "./components/view/ContactsForm";
import { Success } from "./components/view/Success";
import { IProduct, TPayment } from "./types";

const events = new EventEmitter();

const productsCatalog = new Products(events);
const basketModel = new BasketModel(events);
const buyer = new Buyer(events);

const apiClient = new Api(API_URL, {
    headers: { "Content-Type": "application/json" },
});
const larekApi = new LarekApi(apiClient);

const modal = new Modal(document.getElementById("modal-container")!, {
    onClose: () => events.emit("modal:close"),
});

const gallery = document.querySelector(".gallery") as HTMLElement;
const basketIcon = document.querySelector(".header__basket") as HTMLElement;
const basketCounter = document.querySelector(
    ".header__basket-counter",
) as HTMLElement;

const productCardTemplate = document.getElementById(
    "card-catalog",
) as HTMLTemplateElement;
const productPreviewTemplate = document.getElementById(
    "card-preview",
) as HTMLTemplateElement;
const basketItemTemplate = document.getElementById(
    "card-basket",
) as HTMLTemplateElement;
const basketTemplate = document.getElementById("basket") as HTMLTemplateElement;
const orderFormTemplate = document.getElementById(
    "order",
) as HTMLTemplateElement;
const contactsFormTemplate = document.getElementById(
    "contacts",
) as HTMLTemplateElement;
const successTemplate = document.getElementById(
    "success",
) as HTMLTemplateElement;

let isBasketOpen = false;

function validateOrderForm(form: OrderForm) {
    const errors = buyer.validate();
    const isValid = !errors.payment && !errors.address;
    form.valid = isValid;
    form.errors = [errors.payment, errors.address].filter(Boolean).join("; ");
}

function validateContactsForm(form: ContactsForm) {
    const errors = buyer.validate();
    const isValid = !errors.email && !errors.phone;
    form.valid = isValid;
    form.errors = [errors.email, errors.phone].filter(Boolean).join("; ");
}

events.on("products:changed", () => {
    const items = productsCatalog.getItems();
    const cards = items.map((item) => {
        const card = new ProductCard(
            productCardTemplate.content.firstElementChild!.cloneNode(
                true,
            ) as HTMLElement,
            {
                onClick: () => events.emit("product:select", { id: item.id }),
            },
        );
        return card.render(item);
    });
    gallery.replaceChildren(...cards);
});

events.on("product:select", (data: { id: string }) => {
    const product = productsCatalog.getItem(data.id);
    if (product) {
        productsCatalog.setSelected(product);
    }
});

events.on("product:selected", (data: { product: IProduct | null }) => {
    if (!data.product) return;

    const product = data.product;
    const preview = new ProductPreview(
        productPreviewTemplate.content.firstElementChild!.cloneNode(
            true,
        ) as HTMLElement,
        {
            onClickButton: () => {
                if (basketModel.has(product.id)) {
                    basketModel.removeItem(product.id);
                } else {
                    basketModel.addItem(product);
                }
                modal.close();
            },
        },
    );

    const isInBasket = basketModel.has(product.id);
    const buttonText = !product.price
        ? "Недоступно"
        : isInBasket
          ? "Удалить из корзины"
          : "В корзину";

    preview.buttonText = buttonText;
    preview.buttonDisabled = !product.price;

    modal.open(preview.render(product));
});

events.on("basket:changed", () => {
    basketCounter.textContent = String(basketModel.getTotalCount());

    if (isBasketOpen) {
        const basketView = new BasketView(
            basketTemplate.content.firstElementChild!.cloneNode(
                true,
            ) as HTMLElement,
            {
                onClick: () => events.emit("order:open"),
            },
        );

        const items = basketModel.getItems();
        const basketItems = items.map((item, index) => {
            const basketItem = new BasketItem(
                basketItemTemplate.content.firstElementChild!.cloneNode(
                    true,
                ) as HTMLElement,
                {
                    onClickDelete: () => basketModel.removeItem(item.id),
                },
            );
            basketItem.index = index + 1;
            return basketItem.render(item);
        });

        basketView.items = basketItems;
        basketView.total = basketModel.getTotalPrice();

        modal.open(
            basketView.render({
                items: basketItems,
                total: basketModel.getTotalPrice(),
            }),
        );
    }
});

basketIcon.addEventListener("click", () => {
    events.emit("basket:open");
});

events.on("basket:open", () => {
    isBasketOpen = true;

    const basketView = new BasketView(
        basketTemplate.content.firstElementChild!.cloneNode(
            true,
        ) as HTMLElement,
        {
            onClick: () => events.emit("order:open"),
        },
    );

    const items = basketModel.getItems();
    const basketItems = items.map((item, index) => {
        const basketItem = new BasketItem(
            basketItemTemplate.content.firstElementChild!.cloneNode(
                true,
            ) as HTMLElement,
            {
                onClickDelete: () => basketModel.removeItem(item.id),
            },
        );
        basketItem.index = index + 1;
        return basketItem.render(item);
    });

    basketView.items = basketItems;
    basketView.total = basketModel.getTotalPrice();

    modal.open(
        basketView.render({
            items: basketItems,
            total: basketModel.getTotalPrice(),
        }),
    );
});

events.on("order:open", () => {
    isBasketOpen = false;

    const orderForm = new OrderForm(
        orderFormTemplate.content.firstElementChild!.cloneNode(
            true,
        ) as HTMLElement,
        {
            onChange: (data: { field: string; value: string }) => {
                if (data.field === "payment") {
                    buyer.setPayment(data.value as TPayment);
                } else if (data.field === "address") {
                    buyer.setAddress(data.value);
                }
                validateOrderForm(orderForm);
            },
            onSubmit: () => events.emit("order:submit:step1"),
        },
    );

    modal.open(orderForm.render({ payment: "", address: "" }));
    validateOrderForm(orderForm);
});

events.on("order:submit:step1", () => {
    const contactsForm = new ContactsForm(
        contactsFormTemplate.content.firstElementChild!.cloneNode(
            true,
        ) as HTMLElement,
        {
            onChange: (data: { field: string; value: string }) => {
                if (data.field === "email") {
                    buyer.setEmail(data.value);
                } else if (data.field === "phone") {
                    buyer.setPhone(data.value);
                }
                validateContactsForm(contactsForm);
            },
            onSubmit: () => events.emit("order:submit:step2"),
        },
    );

    modal.open(contactsForm.render({ email: "", phone: "" }));
    validateContactsForm(contactsForm);
});

events.on("order:submit:step2", () => {
    const orderData = {
        payment: buyer.getAll().payment,
        email: buyer.getAll().email,
        phone: buyer.getAll().phone,
        address: buyer.getAll().address,
        items: basketModel.getItems().map((item) => item.id),
        total: basketModel.getTotalPrice(),
    };

    larekApi
        .postOrder(orderData)
        .then((response) => {
            basketModel.clear();
            buyer.clear();

            const success = new Success(
                successTemplate.content.firstElementChild!.cloneNode(
                    true,
                ) as HTMLElement,
                {
                    onClick: () => modal.close(),
                },
            );

            modal.open(success.render({ total: response.total }));
        })
        .catch((error) => {
            console.error("Ошибка при оформлении заказа:", error);
        });
});

events.on("modal:close", () => {
    isBasketOpen = false;
    productsCatalog.setSelected(null);
});

larekApi
    .getProductList()
    .then((response) => {
        productsCatalog.setItems(response.items);
    })
    .catch((error) => {
        console.error("Ошибка при загрузке товаров:", error);
    });
