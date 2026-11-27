document.addEventListener('DOMContentLoaded', () => {
    const tourSelect = document.getElementById('tour-select');
    const travelersInput = document.getElementById('travelers');
    const priceDisplay = document.getElementById('price-display');
    const bookingForm = document.getElementById('booking-form');
    const formMessage = document.getElementById('form-message');
    
    const nameInput = document.getElementById('fullname');
    const emailInput = document.getElementById('email');

    // Функция расчета цены в реальном времени
    function calculatePrice() {
        const pricePerPerson = parseFloat(tourSelect.value);
        let travelers = parseInt(travelersInput.value) || 1;

        // Ограничение от 1 до 12
        if (travelers < 1) travelers = 1;
        if (travelers > 12) travelers = 12;
        travelersInput.value = travelers;

        let subtotal = pricePerPerson * travelers;
        let discountText = '';

        // Скидка 10% для групп от 5 человек и более
        if (travelers >= 5) {
            const discount = subtotal * 0.10;
            subtotal -= discount;
            discountText = ' (10% group discount applied!)';
        }

        priceDisplay.textContent = `Total: ${travelers} × ${pricePerPerson} USD = ${subtotal.toFixed(0)} USD${discountText}`;
    }

    // Слушатели событий изменения полей для живого пересчета
    if (tourSelect && travelersInput) {
        tourSelect.addEventListener('change', calculatePrice);
        travelersInput.addEventListener('input', calculatePrice);
        calculatePrice(); // Первичный вызов
    }

    // Обработка отправки формы (Валидация)
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Предотвращаем перезагрузку страницы

            const nameVal = nameInput.value.trim();
            const emailVal = emailInput.value.trim();

            // Сброс старых стилей ошибок
            nameInput.classList.remove('error-input');
            emailInput.classList.remove('error-input');
            formMessage.className = 'form-message';

            // Проверка имени (пустое)
            if (nameVal === '') {
                nameInput.classList.add('error-input');
                showError('Please enter your full name.');
                return;
            }

            // Проверка email (отсутствует @)
            if (emailVal === '' || !emailVal.includes('@')) {
                emailInput.classList.add('error-input');
                showError('Please enter a valid email address containing "@".');
                return;
            }

            // Если всё успешно пройдено
            const finalPriceText = priceDisplay.textContent;
            formMessage.className = 'form-message success';
            formMessage.innerHTML = `Thank you, <strong>${nameVal}</strong>! Your booking has been successfully confirmed.<br>${finalPriceText}`;
        });
    }

    function showError(message) {
        formMessage.className = 'form-message error';
        formMessage.textContent = message;
    }
});