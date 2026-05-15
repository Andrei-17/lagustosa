// Div внутри корзины, в который мы добавляем товары
const cartWrapper = document.querySelector('.cart__content');
// отслеживаем клик на странице
window.addEventListener('click', function (event) {

    // Проверяем, что клик был соврешён по кнопке "Выбрать"
    if (event.target.hasAttribute('data-cart')) {
        
        // Находим карточку с товаром, внутри которой был совершён клик
        const card = event.target.closest('.card');
        // console.log(card);
        
        // Собираем данные с этого товара и записывем их в единый объект productInfo
        const productInfo = {
            id: card.dataset.id,
            // проверить в видео 56 мин
            imgSrc: card.querySelector('.product-img').getAttribute('src'),
            title: card.querySelector('.item-title').innerText,
            price: card.querySelector('.item-price').innerText,
            // counter: card.querySelector('[data-counter]').innerText,
            // weight: card.querySelector('.item-weight').innerText

        }

        // Проверять есть ли такой товар в корзине или нет
        const itemInCart= cartWrapper.querySelector(`[data-id="${productInfo.id}"]`);
        // console.log(itemInCart);
        // Если товар есть в корзине
        if (itemInCart) {
            const counterElement = itemInCart.querySelector('[data-counter]');
            counterElement.innerText = parseInt(counterElement.innerText) + 1;
        } else {
            // Если товара нет в корзине


            // console.log(productInfo);

            // Собранные данные подставим в шаблон для товара в корзине
            const cartItemHTML = `<div class="cart__card">
            <div class="cart__item" data-id="${productInfo.id}">
                                <div class="cart__item-top">
                                    <div class="cart__item-image">
                                        <img src="${productInfo.imgSrc}" alt="${productInfo.title}" class="cart__item-img">
                                    </div>
                                    <div class="cart__item-desc">
                                        <div class="cart__item-title">${productInfo.title}</div>
                                        <div class="cart__item-button"><button class="cart__item-close"><img src="img/icons/Close.svg" alt="" class="cart__close-img"></button></div>
                                    </div>
                                    
                                </div>
                                
                                <div class="cart__item-bottom">
                                    <div class="cart__item-price">${productInfo.price}</div>
                                    <div class="counter__wrapper">
                                        <div class="items__control" data-action="minus">-</div>

                                        <div class="items__current" data-counter>1</div>

                                        <div class="items__control" data-action="plus">+</div>
                                    </div>
                                </div>

                            </div>
                        </div>`;

            // Отобразим товар в корзине
            cartWrapper.insertAdjacentHTML('beforeend', cartItemHTML);

            
        }
        // Отображение статуса корзины Пустая / Полная
        toggleCartStatus();

        // Пересчёт общей стоимости товаров в корзине
        calcCartPriceAndDelivery();




    }
})