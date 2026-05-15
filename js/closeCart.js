window.addEventListener('click', function (event) {
    if (event.target.closest('.cart__item-close')) {
        const cartItemEl = event.target.closest('.cart__card');
        cartItemEl.remove();

        toggleCartStatus();
        calcCartPriceAndDelivery();
    }
});