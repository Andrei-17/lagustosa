// Добавляем прослушку на всём окне
window.addEventListener('click', function (event) {
    // Объявляем переменную для счётчика
    let counter;

    // Проверяем клик строго по кнопкам Плюс или Минус
    if (event.target.dataset.action === 'plus' || event.target.dataset.action === 'minus') {
        // Находим обёртку счётчика
        const counterWrapper = event.target.closest('.counter__wrapper');
        // Находим див в числом счётчика
        counter = counterWrapper.querySelector('[data-counter]');
    }

    
    
    // Проверяем является ли элемент по которому был совершён клик кнопкой Плюс
    if (event.target.dataset.action === 'plus') {
  
        counter.innerText = ++counter.innerText;

    }


    // Проверяем является ли элемент по которому был совершён клик кнопкой Минус
    if (event.target.dataset.action === 'minus') {

        

        // Проверяем чтобы счётчик был больше 1
        if (parseInt(counter.innerText) > 1) {
        // Изменяем текст в счётчике уменьшая его на 1
        counter.innerText = --counter.innerText;
        } else if (event.target.closest('.cart__wrapper') && parseInt(counter.innerText) === 1) {
            // Проверка на товар, который находится в корзине
            console.log('InCart')
            // Удаляем товар из корзины
            event.target.closest('.cart__card').remove();

            // Отображение статуса корзины Пустая / Полная
            toggleCartStatus();

            // Пересчёт общес стоимости товаров в корзине
            calcCartPriceAndDelivery();
        }

        
    }


    // Проверяем клик на + или - внутри корзины
    if (event.target.hasAttribute('data-action') && event.target.closest('.cart__content')) {
        // Пересчёт общей стоимсоти товаров в корзине
        calcCartPriceAndDelivery();

    }

    
});