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
import { Header } from "./components/view/Header";
import { TPayment } from "./types";

const events = new EventEmitter();

const productsCatalog = new Products(events);
const basketModel = new BasketModel(events);
const buyer = new Buyer(events);

const apiClient = new Api(API_URL, {
    headers: { "Content-Type": "application/json" },
});
const larekApi = new LarekApi(apiClient);

const gallery = document.querySelector(".gallery") as HTMLElement;
const headerElement = document.querySelector(".header") as HTMLElement;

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

const modal = new Modal(document.getElementById("modal-container")!, {
    onClose: () => events.emit("modal:close"),
});

const header = new Header(headerElement, {
    onBasketClick: () => events.emit("basket:open"),
});

const productPreview = new ProductPreview(
    productPreviewTemplate.content.firstElementChild!.cloneNode(
        true,
    ) as HTMLElement,
    {
        onClickButton: () => events.emit("preview:click"),
    },
);

const basketView = new BasketView(
    basketTemplate.content.firstElementChild!.cloneNode(true) as HTMLElement,
    {
        onClick: () => events.emit("order:open"),
    },
);

const orderForm = new OrderForm(
    orderFormTemplate.content.firstElementChild!.cloneNode(true) as HTMLElement,
    {
        onChange: (data: { field: string; value: string }) => {
            if (data.field === "payment") {
                buyer.setPayment(data.value as TPayment);
            } else if (data.field === "address") {
                buyer.setAddress(data.value);
            }
        },
        onSubmit: () => events.emit("order:submit:step1"),
    },
);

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
        },
        onSubmit: () => events.emit("order:submit:step2"),
    },
);

const success = new Success(
    successTemplate.content.firstElementChild!.cloneNode(true) as HTMLElement,
    {
        onClick: () => modal.close(),
    },
);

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

events.on("product:selected", () => {
    const product = productsCatalog.getSelected();
    if (!product) return;

    const isInBasket = basketModel.has(product.id);
    const buttonText = !product.price
        ? "Недоступно"
        : isInBasket
          ? "Удалить из корзины"
          : "В корзину";

    productPreview.title = product.title;
    productPreview.image = product.image;
    productPreview.category = product.category;
    productPreview.price = product.price;
    productPreview.description = product.description;
    productPreview.buttonText = buttonText;
    productPreview.buttonDisabled = !product.price;

    modal.open(productPreview.render());
});

events.on("preview:click", () => {
    const product = productsCatalog.getSelected();
    if (!product) return;

    if (basketModel.has(product.id)) {
        basketModel.removeItem(product.id);
    } else {
        basketModel.addItem(product);
    }
    modal.close();
});

events.on("basket:changed", () => {
    header.counter = basketModel.getTotalCount();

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
    basketView.render();
});

events.on("basket:open", () => {
    modal.open(basketView.render());
});

events.on("order:open", () => {
    modal.open(orderForm.render());
});

events.on("buyer:changed", () => {
    const buyerData = buyer.getAll();
    const errors = buyer.validate();

    orderForm.payment = (buyerData.payment ?? "") as TPayment | "";
    orderForm.address = buyerData.address;
    orderForm.valid = !errors.payment && !errors.address;
    orderForm.errors = [errors.payment, errors.address]
        .filter(Boolean)
        .join("; ");

    contactsForm.email = buyerData.email;
    contactsForm.phone = buyerData.phone;
    contactsForm.valid = !errors.email && !errors.phone;
    contactsForm.errors = [errors.email, errors.phone]
        .filter(Boolean)
        .join("; ");
});

events.on("order:submit:step1", () => {
    modal.open(contactsForm.render());
});

events.on("order:submit:step2", () => {
    const buyerData = buyer.getAll();
    const orderData = {
        payment: buyerData.payment,
        email: buyerData.email,
        phone: buyerData.phone,
        address: buyerData.address,
        items: basketModel.getItems().map((item) => item.id),
        total: basketModel.getTotalPrice(),
    };

    larekApi
        .postOrder(orderData)
        .then((response) => {
            basketModel.clear();
            buyer.clear();

            success.total = response.total;
            modal.open(success.render());
        })
        .catch((error) => {
            console.error("Ошибка при оформлении заказа:", error);
        });
});

events.on("modal:close", () => {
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
