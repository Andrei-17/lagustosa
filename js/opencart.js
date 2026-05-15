let openCart = document.getElementById('openCartBtn');
let cart = document.querySelector('.cart');
let closeCartBtn = document.querySelector('.closeCart');
let overlay = document.querySelector('.overlay');
let closeCart = document.getElementById('closeCartBtnAll');
let blockScroll = document.getElementById('body1');
// 



// При нажатии на кнопку корзина открывается
openCart.onclick = () => {
    cart.classList.add('active');
    closeCartBtn.classList.add('active');
    overlay.classList.add('active');
    
    blockScroll.classList.add('no-scroll');
}
// При нажатии на кнопку корзина закрывается
closeCart.onclick = () => {
    cart.classList.remove('active');
    closeCartBtn.classList.remove('active');
    overlay.classList.remove('active');

    blockScroll.classList.remove('no-scroll');
}
// Если клик по оверлею всё исчезает
overlay.onclick = () => {
    cart.classList.remove('active');
    closeCartBtn.classList.remove('active');
    overlay.classList.remove('active');

    blockScroll.classList.remove('no-scroll');

    
}