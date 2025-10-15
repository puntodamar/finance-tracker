export const useCurrencyFormatter =  (amount) => {
    
    const currency = computed(() => {
        return new Intl.NumberFormat('en-ID', {
            style: 'currency',
            currency: 'IDR',
        }).format(isRef(amount) ? amount.value : amount);
    })
    
    return {
        currency
    }
}
