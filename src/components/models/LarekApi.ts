import {
    IApi,
    IProductListResponse,
    IOrderRequest,
    IOrderResponse,
} from "../../types";

export class LarekApi {
    private api: IApi;

    constructor(api: IApi) {
        this.api = api;
    }

    getProductList(): Promise<IProductListResponse> {
        return this.api.get<IProductListResponse>("/product/");
    }

    postOrder(order: IOrderRequest): Promise<IOrderResponse> {
        return this.api.post<IOrderResponse>("/order/", order);
    }
}
