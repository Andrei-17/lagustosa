function calcCartPriceAndDelivery() {
    const cartContent = document.querySelector('.cart__content');
    const cartItems = document.querySelectorAll('.cart__item');
    const totalPriceEl = document.querySelector('.cart__cost-total');
    const deliveryCost = document.querySelector('.cart__cost-free');
    const cartCostSmallEl = document.querySelector('.cart__cost-small')
    let totalPrice = 0;

    cartItems.forEach(function(item) {
        const amountEl = item.querySelector('[data-counter]');
        const priceEl = item.querySelector('.cart__item-price');
        const currentPrice = parseInt(amountEl.innerText) * parseInt(priceEl.innerText);
        totalPrice += currentPrice;
    });
    // Отображаем цену на странице
    totalPriceEl.innerText = totalPrice;
    if(totalPrice >= 1000) {
        cartCostSmallEl.classList.add('none');
    } else {
        cartCostSmallEl.classList.remove('none');
    }
    // Указываем стоимость доставки
    if (totalPrice >= 1000) {
        deliveryCost.classList.add('free');
        deliveryCost.innerText = 'бесплатно';
    } else {
        deliveryCost.classList.remove('free');
        deliveryCost.innerText = '250 ₽'
    }
}