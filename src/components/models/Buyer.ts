import { IBuyer, TPayment, FormErrors } from "../../types";
import { EventEmitter } from "../base/Events";

export class Buyer {
    private payment: TPayment | null;
    private email: string;
    private phone: string;
    private address: string;

    constructor(private events: EventEmitter) {
        this.payment = null;
        this.email = "";
        this.phone = "";
        this.address = "";
    }

    setPayment(value: TPayment): void {
        this.payment = value;
        this.events.emit("buyer:changed", { field: "payment", value });
    }

    setEmail(value: string): void {
        this.email = value;
        this.events.emit("buyer:changed", { field: "email", value });
    }

    setPhone(value: string): void {
        this.phone = value;
        this.events.emit("buyer:changed", { field: "phone", value });
    }

    setAddress(value: string): void {
        this.address = value;
        this.events.emit("buyer:changed", { field: "address", value });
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
        this.events.emit("buyer:changed");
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
