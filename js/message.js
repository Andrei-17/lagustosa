const orderBtnEl = document.querySelector('.order__button-item');
const message = document.getElementById('orderMessage');

let timer;

orderBtnEl.addEventListener('click', () => {
    message.classList.add('show');

    const cartCardItemsEl = document.querySelectorAll('.cart__card');

    cartCardItemsEl.forEach(item => {
        item.remove();
    });
    calcCartPriceAndDelivery();
    toggleCartStatus();

    clearTimeout(timer);
    timer = setTimeout(() => {
        message.classList.remove('show');
    }, 3000);
});