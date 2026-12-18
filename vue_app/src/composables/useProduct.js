import { productsApi } from "@/api/productApi";
import { productForCarousel } from "@/mappers/products";
import { useQuery } from "@tanstack/vue-query";
import { computed, toValue } from "vue"

export const productKeys = {
    all: ['products'],
    carousel: (endpoint) => [...productKeys.all, 'carousel', endpoint],
    search : (query, params) => [...productKeys.all, 'search', query, params],
    details : (id) => [...productKeys.all, 'detail', id],
}



export function useCarouselProducts(endpointInput){
    const endpoint = computed(() => toValue(endpointInput));

    return useQuery({
        queryKey: computed(() => productKeys.carousel(endpoint.value)),
        queryFn: ({signal}) => productsApi.byEndpoint(endpoint.value, signal),
        select: (data) => productForCarousel(data),
        enabled: computed(() => Boolean(endpoint.value))
    })
}


export function useSearchProducts(searchTextInput, params = {limit : 20}){
    const searchText = computed(() => (toValue(searchTextInput) || '').trim())

    return useQuery({
        queryKey: computed(()  => productKeys.search(searchText.value, params)),
        queryFn: ({signal}) => productsApi.search(searchText.value, params, signal),
        select: (data) => productForCarousel(data),
        enabled: computed(() => Boolean(searchText.value))
    })
}


export function useProductDetails(idInput){
    const productId = computed(() => (toValue(idInput)))


    return useQuery({
        queryKey: computed(() => productKeys.details(productId.value)),
        queryFn: ({signal}) => productsApi.byId(productId.value, signal),
        enabled: computed(() => Boolean(productId.value))
    })
}