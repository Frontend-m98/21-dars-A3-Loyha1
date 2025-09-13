import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Item } from '../models/item';

@Injectable({ providedIn: 'root' })
export class MenuService {
    // ^ data
    readonly items: Item[] = [
        // & readonly faqat o‘qish mumkin bo‘lgan property yoki field degani.
        {
            id: '1asdwgjasdadf',
            title: 'Iphone 16 Pro Max',
            sellerName: 'Apple store',
            imgSrc: "https://m.media-amazon.com/images/I/71XXJC7V8tL._UF1000,1000_QL80_.jpg",
            price: 1850,
        },
        {
            id: '2asdwgjfggfhfh',
            title: 'Iphone 16 Pro',
            sellerName: 'Apple store',
            imgSrc: "https://cdn-eshop.jo.zain.com/images/thumbs/0069293_iphone-16-pro-max_600.webp",
            price: 1650,
        },
        {
            id: '3asddgdfgfddwgj',
            title: 'Iphone 16 Plus',
            sellerName: 'Apple store',
            imgSrc: "https://istyle.hr/cdn/shop/files/IMG-14772649_8dfeb342-1593-4445-a694-0630575966df.jpg?v=1727231396&width=823",
            price: 1350,
        },
        {
            id: '4asdwgasasdaj',
            title: 'Iphone 16 Standart',
            sellerName: 'Apple store',
            imgSrc: "https://m.media-amazon.com/images/I/61zwK7mmLtL._UF1000,1000_QL80_.jpg",
            price: 1250,
        },
        {
            id: '5asdwgsdfsfsj',
            title: 'Samsung s25 Ultra',
            sellerName: 'Apple store',
            imgSrc: "https://a.allegroimg.com/original/11bd6b/e251dc0d43eca63083843715c956/Skorzane-Etui-do-Samsung-Galaxy-S25-Ultra-Electro-Frame-Leather-cover-case",
            price: 1650,
        },
        {
            id: '6asdwgj',
            title: 'Samsung s25 Edge',
            sellerName: 'Apple store',
            imgSrc: "https://cdn.shopify.com/s/files/1/0327/9585/2937/files/S25edgeSilvercopy.jpg?v=1747120604",
            price: 1250,
        },
        {
            id: '7asdwgj',
            title: 'Samsung Galaxy Z Fold7',
            sellerName: 'Apple store',
            imgSrc: "https://happyphone.vn/wp-content/uploads/2025/07/Samsung-Galaxy-Z-Fold-7-mau-xanh-dang-sale-khuyen-mai-2.jpg",
            price: 2150,
        },
        {
            id: '8asdfsfsdwgj',
            title: 'Samsung Galaxy A56',
            sellerName: 'Apple store',
            imgSrc: "https://video-shoper.ru/upload/iblock/d0c/itnx4wsgsrwrp7l6f3ncs9wwhrcif3z0.jpg",
            price: 800,
        },
        {
            id: '9adgfdgdfsdwgj',
            title: 'Xiaomi 15 Ultra',
            sellerName: 'Apple store',
            imgSrc: "https://vladimir.ibrat.ru/upload/iblock/4e6/sonz79qk20m112pqnisqt35n7x5q0x2g.jpg",
            price: 1350,
        },
        {
            id: '10sdfsfsasdwgj',
            title: 'Xiaomi Mix Flip',
            sellerName: 'Apple store',
            imgSrc: "https://cdn.mediapark.uz/imgs/1d37f1f3-234b-4393-9a63-6645d6cb11a8_%D0%A1%D0%BC%D0%B0%D1%80%D1%82%D1%84%D0%BE%D0%BD-Xiaomi-MIX-12GB+512GB-Flip-Black-01.webp",
            price: 1050,
        },
        {
            id: '11adfsfssdwgj',
            title: 'Xiaomi 14T Pro',
            sellerName: 'Apple store',
            imgSrc: "https://www.phoneplacekenya.com/wp-content/uploads/2024/06/Xiaomi-14T-Pro-b.jpg",
            price: 1450,
        },
        {
            id: '12asdfgfgffwgj',
            title: 'Xiaomi 12T Pro DANIEL',
            sellerName: 'Apple store',
            imgSrc: "https://main-cdn.sbermegamarket.ru/big1/hlr-system/-14/663/040/186/131/127/600012491595b0.jpeg",
            price: 899,
        },
    ];
}