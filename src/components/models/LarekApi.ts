import {
    IApi,
    IProductListResponse,
    IOrderRequest,
    IOrderResponse,
} from "../../types";
import { API_URL } from "../../utils/constants";

export class LarekApi {
    private api: IApi;

    constructor(api: IApi) {
        this.api = api;
    }

    getProductList(): Promise<IProductListResponse> {
        return this.api.get<IProductListResponse>(`${API_URL}/product/`);
    }

    postOrder(order: IOrderRequest): Promise<IOrderResponse> {
        return this.api.post<IOrderResponse>(`${API_URL}/order/`, order);
    }
}
