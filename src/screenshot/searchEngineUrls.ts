import {SearchEngine} from "../../src-tauri/bindings/SearchEngine.ts";

export const searchEngineUrls: Record<SearchEngine, string> = {
    google_lens: "https://google.com/",
    lenso_a_i: "https://lenso.ai/en",
    bing_images: "https://www.bing.com/images/details/%7B0%7D",
    yandex_images: "https://yandex.com/images/?lr=21414&redircnt=1792237267.1/",
    baidu_image_search: "https://image.baidu.com/",
    getty_images: "https://www.gettyimages.com/",
    i_stock: "https://www.istockphoto.com/",
    adobe_stock: "https://stock.adobe.com/",
};

export const searchEngineTitles: Record<SearchEngine, string> = {
    google_lens: "Google Lens",
    lenso_a_i: "Lenso AI",
    bing_images: "Bing Images",
    yandex_images: "Yandex Images",
    baidu_image_search: "Baidu Image Search",
    getty_images: "Getty Images",
    i_stock: "iStock",
    adobe_stock: "Adobe Stock",
};
