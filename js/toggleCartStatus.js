function toggleCartStatus () {
    

    const cartItem = document.querySelectorAll('.cart__item');
    const cartEmptyBadge = document.querySelector('[data-cart-empty]');
    
    const orderForm = document.querySelector('#order__form');

    const cartCostEl = document.querySelector('.cart__cost');

    if (cartItem.length > 0) {
        console.log('FULL');
        cartEmptyBadge.classList.add('none');

        orderForm.classList.remove('none');
        cartCostEl.classList.remove('none');
    } else {
        console.log('EMPTY');
        cartEmptyBadge.classList.remove('none');

        orderForm.classList.add('none');
        cartCostEl.classList.add('none');
    }
    



}

