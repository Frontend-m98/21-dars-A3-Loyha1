import { Item } from "../../menu/models/item";

export interface ICartItem extends Item {
    count: number;
}    