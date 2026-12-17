import { IBuyer, TPayment, FormErrors } from "../../types";

export class Order {
    payment: TPayment | "";
    email: string;
    phone: string;
    address: string;

    constructor() {
        this.payment = "";
        this.email = "";
        this.phone = "";
        this.address = "";
    }

    setPayment(value: TPayment): void {
        this.payment = value;
    }

    setEmail(value: string): void {
        this.email = value;
    }

    setPhone(value: string): void {
        this.phone = value;
    }

    setAddress(value: string): void {
        this.address = value;
    }

    getAll(): IBuyer {
        return {
            payment: this.payment as TPayment,
            email: this.email,
            phone: this.phone,
            address: this.address,
        };
    }

    clear(): void {
        this.payment = "";
        this.email = "";
        this.phone = "";
        this.address = "";
    }

    validate(): FormErrors {
        const errors: FormErrors = {};

        if (this.payment === "") {
            errors.payment = "Не выбран вид оплаты";
        }
        if (this.email === "") {
            errors.email = "Укажите емэйл";
        }
        if (this.phone === "") {
            errors.phone = "Укажите телефон";
        }
        if (this.address === "") {
            errors.address = "Укажите адрес доставки";
        }

        return errors;
    }
}
