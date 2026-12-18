import { IBuyer, TPayment, FormErrors } from "../../types";

export class Buyer {
    private payment: TPayment | null;
    private email: string;
    private phone: string;
    private address: string;

    constructor() {
        this.payment = null;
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
            payment: this.payment,
            email: this.email,
            phone: this.phone,
            address: this.address,
        };
    }

    clear(): void {
        this.payment = null;
        this.email = "";
        this.phone = "";
        this.address = "";
    }

    validate(): FormErrors {
        const errors: FormErrors = {};

        if (this.payment === null) {
            errors.payment = "Не выбран вид оплаты";
        }
        if (!this.email.trim()) {
            errors.email = "Укажите емэйл";
        }
        if (!this.phone.trim()) {
            errors.phone = "Укажите телефон";
        }
        if (!this.address.trim()) {
            errors.address = "Укажите адрес доставки";
        }

        return errors;
    }
}
