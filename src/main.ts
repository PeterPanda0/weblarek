import "./scss/styles.scss";
import "./scss/styles.scss";

import { Api } from "./components/base/Api";
import { API_URL } from "./utils/constants";
import { apiProducts } from "./utils/data";
import { Products } from "./components/models/Products";
import { Basket } from "./components/models/Basket";
import { Order } from "./components/models/Order";
import { LarekApi } from "./components/models/LarekApi";
import { TPayment } from "./types";

const productsCatalog = new Products();
const basket = new Basket();
const order = new Order();

const apiClient = new Api(API_URL, {
    headers: { "Content-Type": "application/json" },
});
const larekApi = new LarekApi(apiClient);

console.log("=== Тестирование модели Products ===");

productsCatalog.setItems(apiProducts.items);
console.log(
    "Массив товаров из каталога после setItems:",
    productsCatalog.getItems(),
);

const existingProductId = apiProducts.items[0].id;
console.log(
    `Товар с id="${existingProductId}":`,
    productsCatalog.getItem(existingProductId),
);

console.log(
    'Товар с несуществующим id="non-existent":',
    productsCatalog.getItem("non-existent"),
);

const selectedProduct = apiProducts.items[1];
productsCatalog.setSelected(selectedProduct);
console.log("Выбранный товар для просмотра:", productsCatalog.getSelected());

productsCatalog.setSelected(null);
console.log("Выбранный товар после сброса:", productsCatalog.getSelected());

console.log("\n=== Тестирование модели Basket ===");

console.log("Товары в пустой корзине:", basket.getItems());
console.log("Количество товаров в пустой корзине:", basket.getTotalCount());
console.log("Общая стоимость в пустой корзине:", basket.getTotalPrice());

const productForBasket = apiProducts.items[0];
basket.addItem(productForBasket);
console.log("Корзина после добавления первого товара:", basket.getItems());

basket.addItem(apiProducts.items[1]);
console.log("Корзина после добавления второго товара:", basket.getItems());

basket.addItem(productForBasket);
console.log("Корзина после попытки добавить дубликат:", basket.getItems());
console.log("Количество товаров в корзине:", basket.getTotalCount());
console.log("Общая стоимость корзины:", basket.getTotalPrice());

console.log(
    `Товар с id="${productForBasket.id}" в корзине:`,
    basket.has(productForBasket.id),
);
console.log('Товар с id="non-existent" в корзине:', basket.has("non-existent"));

basket.removeItem(productForBasket.id);
console.log("Корзина после удаления первого товара:", basket.getItems());
console.log("Общая стоимость корзины после удаления:", basket.getTotalPrice());

basket.clear();
console.log("Корзина после очистки:", basket.getItems());
console.log("Количество товаров после очистки:", basket.getTotalCount());

console.log("\n=== Тестирование модели Order ===");

console.log("Валидация пустых данных:", order.validate());

order.setPayment("card" as TPayment);
console.log("Валидация после установки только payment:", order.validate());

order.setEmail("test@example.com");
console.log("Валидация после установки payment и email:", order.validate());

order.setPhone("+7 (999) 123-45-67");
order.setAddress("г. Москва, ул. Примерная, д. 1");
console.log("Валидация после заполнения всех полей:", order.validate());

console.log("Все данные покупателя:", order.getAll());

order.clear();
console.log("Данные покупателя после очистки:", order.getAll());
console.log("Валидация после очистки:", order.validate());

console.log("\n=== Запрос к серверу ===");

larekApi
    .getProductList()
    .then((response) => {
        console.log("Получен ответ от сервера:", response);

        productsCatalog.setItems(response.items);
        console.log(
            "Массив товаров из каталога после запроса к серверу:",
            productsCatalog.getItems(),
        );
    })
    .catch((error) => {
        console.error("Ошибка при запросе к серверу:", error);
    });
