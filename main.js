document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех модулей
    initNavigation();
    initQuiz();
    initServices();
    initApartments();
    initDirections();
    initModals();
    initContactForms();
});

// Навигация и меню
function initNavigation() {
    // Бургер-меню
    const menuToggle = document.querySelector('.menu-toggle');
    const sideMenu = createSideMenu();
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sideMenu.classList.add('open');
        });
    }

    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Кнопка подбора недвижимости
    const findPropertyBtn = document.getElementById('findPropertyBtn');
    if (findPropertyBtn) {
        findPropertyBtn.addEventListener('click', function() {
            document.querySelector('.quiz-section').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    }
}

function createSideMenu() {
    const sideMenu = document.createElement('div');
    sideMenu.className = 'side-menu';
    sideMenu.innerHTML = `
        <div class="side-menu-inner">
            <button class="close-menu">×</button>
            <nav class="side-nav">
                <a href="#services">Услуги</a>
                <a href="#apartments">Апартаменты</a>
                <a href="#about">О компании</a>
                <a href="#directions">Направления</a>
                <a href="#contacts">Контакты</a>
            </nav>
        </div>
    `;
    
    document.body.appendChild(sideMenu);
    
    const closeBtn = sideMenu.querySelector('.close-menu');
    closeBtn.addEventListener('click', () => {
        sideMenu.classList.remove('open');
    });
    
    // Закрытие меню при клике вне его
    document.addEventListener('click', (e) => {
        if (!sideMenu.contains(e.target) && !e.target.closest('.menu-toggle')) {
            sideMenu.classList.remove('open');
        }
    });
    
    return sideMenu;
}

// Квиз
// Quiz Functionality
function initQuiz() {
    const quizData = [
        {
            question: "Выберите местоположение объекта",
            type: "choice",
            choices: [
                { 
                    text: "В России", 
                    value: "russia",
                    image: "img/Group 10.png",
                    info: {
                        title: "Работа в России",
                        content: "Мы работаем по всей территории РФ и предлагаем полный спектр услуг по покупке, продаже и аренде недвижимости."
                    }
                },
                { 
                    text: "За границей", 
                    value: "abroad",
                    image: "img/Group 10.1.png",
                    info: {
                        title: "Международная недвижимость",
                        content: "Наша компания имеет представительства в 17 странах мира и предлагает услуги по покупке недвижимости за рубежом."
                    }
                }
            ]
        },
        {
            question: "Какой тип недвижимости вас интересует?",
            type: "choice",
            choices: [
                { 
                    text: "Квартира", 
                    value: "apartment",
                    image: "img/apartment-icon.jpg",
                    info: {
                        title: "Квартиры",
                        content: "Подбор квартир в новостройках и вторичном рынке. Помощь с ипотекой и юридическим сопровождением."
                    }
                },
                { 
                    text: "Дом/Коттедж", 
                    value: "house",
                    image: "img/house-icon.jpg",
                    info: {
                        title: "Дома и коттеджи",
                        content: "Продажа загородной недвижимости, таунхаусов, коттеджей. Подбор участков и строительство под ключ."
                    }
                },
                { 
                    text: "Коммерческая", 
                    value: "commercial",
                    image: "img/commercial-icon.jpg",
                    info: {
                        title: "Коммерческая недвижимость",
                        content: "Офисные помещения, торговые площади, склады. Инвестиции в коммерческую недвижимость."
                    }
                },
                { 
                    text: "Элитная недвижимость", 
                    value: "luxury",
                    image: "img/luxury-icon.jpg",
                    info: {
                        title: "Элитная недвижимость",
                        content: "Пентхаусы, апартаменты в Москва-Сити, резиденции. Эксклюзивные предложения для требовательных клиентов."
                    }
                }
            ]
        },
        {
            question: "Ваш бюджет?",
            type: "choice",
            choices: [
                { 
                    text: "До 20 млн ₽", 
                    value: "budget_20",
                    image: "img/budget-low.jpg",
                    info: {
                        title: "Бюджет до 20 млн ₽",
                        content: "Оптимальные предложения в бюджетном сегменте. Помощь в получении ипотеки на выгодных условиях."
                    }
                },
                { 
                    text: "20-50 млн ₽", 
                    value: "budget_50",
                    image: "img/budget-medium.jpg",
                    info: {
                        title: "Бюджет 20-50 млн ₽",
                        content: "Широкий выбор качественной недвижимости в среднем ценовом сегменте с хорошей ликвидностью."
                    }
                },
                { 
                    text: "50-100 млн ₽", 
                    value: "budget_100",
                    image: "img/budget-high.jpg",
                    info: {
                        title: "Бюджет 50-100 млн ₽",
                        content: "Премиальные предложения в бизнес-классе. Инвестиционно привлекательные объекты."
                    }
                },
                { 
                    text: "Более 100 млн ₽", 
                    value: "budget_100plus",
                    image: "img/budget-luxury.jpg",
                    info: {
                        title: "Бюджет более 100 млн ₽",
                        content: "Эксклюзивные объекты премиум-класса. Индивидуальный подбор и сопровождение сделок."
                    }
                }
            ]
        },
        {
            question: "Цель приобретения?",
            type: "choice",
            choices: [
                { 
                    text: "Для себя", 
                    value: "personal",
                    image: "img/personal-use.jpg",
                    info: {
                        title: "Для личного проживания",
                        content: "Подбор недвижимости с учетом ваших потребностей и предпочтений для комфортного проживания."
                    }
                },
                { 
                    text: "Инвестиция", 
                    value: "investment",
                    image: "img/investment.jpg",
                    info: {
                        title: "Инвестиционные цели",
                        content: "Подбор объектов с высокой доходностью и потенциалом роста стоимости. Помощь в управлении активами."
                    }
                },
                { 
                    text: "Сдача в аренду", 
                    value: "rent",
                    image: "img/rental.jpg",
                    info: {
                        title: "Сдача в аренду",
                        content: "Объекты с высокой арендной доходностью. Полное управление недвижимостью и поиск арендаторов."
                    }
                }
            ]
        },
        {
            question: "Сроки покупки?",
            type: "choice",
            choices: [
                { 
                    text: "Срочно (до 1 месяца)", 
                    value: "urgent",
                    image: "img/urgent.jpg",
                    info: {
                        title: "Срочная покупка",
                        content: "Экспресс-подбор готовых к сделке объектов. Ускоренное оформление всех документов."
                    }
                },
                { 
                    text: "1-3 месяца", 
                    value: "medium_term",
                    image: "img/medium-term.jpg",
                    info: {
                        title: "Планируемая покупка",
                        content: "Поиск оптимального варианта с тщательным анализом рынка и проверкой объектов."
                    }
                },
                { 
                    text: "Более 3 месяцев", 
                    value: "long_term",
                    image: "img/long-term.jpg",
                    info: {
                        title: "Долгосрочный поиск",
                        content: "Поиск идеального варианта с учетом всех пожеланий. Мониторинг новых предложений."
                    }
                },
                { 
                    text: "Только изучаю рынок", 
                    value: "research",
                    image: "img/research.jpg",
                    info: {
                        title: "Изучение рынка",
                        content: "Консультации и аналитика рынка недвижимости. Помощь в определении критериев поиска."
                    }
                }
            ]
        }
    ];

    let currentQuestion = 0;
    let userAnswers = {};
    const benefits = document.querySelectorAll('.benefit-item');

    initializeQuiz();

    function initializeQuiz() {
        updateProgress();
        renderQuestion();
        setupEventListeners();
    }

    function setupEventListeners() {
        // Choice selection
        document.addEventListener('click', function(e) {
            if (e.target.closest('.choice-option')) {
                const choiceOption = e.target.closest('.choice-option');
                const choiceInput = choiceOption.querySelector('.choice-input');
                const choicesContainer = choiceOption.closest('.choices-container');
                
                // Remove active class from all choices
                choicesContainer.querySelectorAll('.choice-option').forEach(option => {
                    option.classList.remove('active');
                });
                
                // Add active class to selected choice
                choiceOption.classList.add('active');
                choiceInput.checked = true;
                
                // Enable continue button
                document.querySelector('.continue-btn').disabled = false;
                
                // Show info box
                const choiceValue = choiceInput.value;
                const currentQuestionData = quizData[currentQuestion];
                const selectedChoice = currentQuestionData.choices.find(choice => choice.value === choiceValue);
                
                if (selectedChoice && selectedChoice.info) {
                    showInfoBox(selectedChoice.info);
                }
            }
        });

        // Continue button
        document.querySelector('.continue-btn').addEventListener('click', function() {
            const selectedChoice = document.querySelector('.choice-input:checked');
            
            if (selectedChoice) {
                saveAnswer();
                currentQuestion++;
                
                if (currentQuestion < quizData.length) {
                    updateProgress();
                    renderQuestion();
                    updateBenefits();
                } else {
                    completeQuiz();
                }
            }
        });
    }

    function renderQuestion() {
        const questionData = quizData[currentQuestion];
        const quizCard = document.querySelector('.quiz-card');
        
        quizCard.querySelector('.question-title').textContent = questionData.question;
        
        const choicesContainer = quizCard.querySelector('.choices-container');
        choicesContainer.innerHTML = '';
        
        questionData.choices.forEach(choice => {
            const choiceElement = document.createElement('label');
            choiceElement.className = 'choice-option';
            choiceElement.innerHTML = `
                <input type="radio" name="question_${currentQuestion}" value="${choice.value}" class="choice-input">
                <div class="choice-checkmark"></div>
                <img src="${choice.image}" alt="${choice.text}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5JbWFnZTwvdGV4dD48L3N2Zz4='">
                <span>${choice.text}</span>
            `;
            choicesContainer.appendChild(choiceElement);
        });
        
        // Reset continue button
        document.querySelector('.continue-btn').disabled = true;
        
        // Hide info box
        document.querySelector('.info-box').classList.remove('show');
    }

    function updateProgress() {
        const progressFill = document.querySelector('.progress-fill');
        const progressText = document.querySelector('.progress-text');
        const questionsCounter = document.querySelector('.questions-counter');
        
        const progress = ((currentQuestion) / quizData.length) * 100;
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `Вопрос ${currentQuestion + 1} из ${quizData.length}`;
        questionsCounter.textContent = `Вы ответили на: ${currentQuestion}/${quizData.length} вопросов`;
    }

    function updateBenefits() {
        // Mark benefits as completed based on progress
        const progress = (currentQuestion / quizData.length) * 100;
        
        if (progress >= 33 && !benefits[0].classList.contains('completed')) {
            benefits[0].classList.add('completed');
            benefits[0].setAttribute('data-completed', 'true');
        }
        
        if (progress >= 66 && !benefits[1].classList.contains('completed')) {
            benefits[1].classList.add('completed');
            benefits[1].setAttribute('data-completed', 'true');
        }
        
        if (progress >= 100 && !benefits[2].classList.contains('completed')) {
            benefits[2].classList.add('completed');
            benefits[2].setAttribute('data-completed', 'true');
        }
    }

    function showInfoBox(info) {
        const infoBox = document.querySelector('.info-box');
        infoBox.innerHTML = `
            <span class="info-close">×</span>
            <h4>${info.title}</h4>
            <p>${info.content}</p>
        `;
        infoBox.classList.add('show');
        
        // Close button
        infoBox.querySelector('.info-close').addEventListener('click', () => {
            infoBox.classList.remove('show');
        });
    }

    function saveAnswer() {
        const selectedChoice = document.querySelector('.choice-input:checked');
        if (selectedChoice) {
            userAnswers[`question_${currentQuestion}`] = {
                question: quizData[currentQuestion].question,
                answer: selectedChoice.value,
                text: selectedChoice.closest('.choice-option').querySelector('span').textContent
            };
        }
    }

    function completeQuiz() {
        const quizCard = document.querySelector('.quiz-card');
        quizCard.innerHTML = `
            <div class="quiz-completed">
                <div class="success-icon">✓</div>
                <h3>Тест завершен!</h3>
                <p>Спасибо за ваши ответы! На основе предоставленной информации мы подберем для вас лучшие варианты недвижимости.</p>
                <p><strong>В подарок вы получите бутылку шампанского Veuve Clicquot!</strong></p>
                <div class="result-actions">
                    <button class="btn-primary" onclick="window.location.href='catalog.html'">Посмотреть каталог</button>
                    <button class="btn-outline" onclick="resetQuiz()">Пройти тест еще раз</button>
                </div>
            </div>
        `;
        
        // Mark all benefits as completed
        benefits.forEach(benefit => {
            benefit.classList.add('completed');
            benefit.setAttribute('data-completed', 'true');
        });
        
        // Send results to server
        sendQuizResults(userAnswers);
    }

    function resetQuiz() {
        currentQuestion = 0;
        userAnswers = {};
        
        // Reset benefits
        benefits.forEach(benefit => {
            benefit.classList.remove('completed');
            benefit.setAttribute('data-completed', 'false');
        });
        
        initializeQuiz();
    }

    // Make resetQuiz globally available
    window.resetQuiz = resetQuiz;
}

// Initialize quiz when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initQuiz();
});
// Услуги
function initServices() {
    const servicesData = [
        { 
            title: "Жилая недвижимость", 
            description: "Сопровождение сделок по продаже, купли и аренде объектов недвижимости под ключ.", 
            image: "img/Rectangle 12.png", 
            classType: "service-main", 
            hasButton: true 
        },
        { 
            title: "Доходная недвижимость", 
            description: "Инвестиции в коммерческую недвижимость с гарантированной доходностью.", 
            image: "img/Rectangle 12.1.png", 
            classType: "service-sub" 
        },
        { 
            title: "Инвестиционные операции", 
            description: "Профессиональное управление инвестиционными портфелями недвижимости.", 
            image: "img/Rectangle 12.3.png", 
            classType: "service-sub" 
        },
        { 
            title: "Покупка яхт", 
            description: "Подбор и приобретение яхт премиум-класса по всему миру.", 
            image: "img/Rectangle 12.2.png", 
            classType: "service-wide" 
        },
        { 
            title: "Консьерж сервис", 
            description: "Полное сопровождение клиентов на всех этапах работы с недвижимостью.", 
            image: "img/Rectangle 12.5.png", 
            classType: "service-sub"
        },
        { 
            title: "Доверительное управление", 
            description: "Профессиональное управление вашей недвижимостью для максимизации доходности.", 
            image: "img/Rectangle 12.4.png", 
            classType: "service-wide" 
        }
    ];

    const gridContainer = document.getElementById('servicesGrid');
    if (!gridContainer) return;

    servicesData.forEach((service, index) => {
        const serviceElement = createServiceElement(service, index);
        gridContainer.appendChild(serviceElement);
    });
}

function createServiceElement(service, index) {
    const item = document.createElement('a');
    item.href = '#';
    item.className = `service-item ${service.classType}`;
    item.style.animationDelay = `${0.1 + index * 0.1}s`;

    const bgDiv = document.createElement('div');
    bgDiv.className = 'service-bg';
    
    const img = document.createElement('img');
    img.src = service.image;
    img.alt = service.title;
    img.loading = 'lazy';
    
    bgDiv.appendChild(img);

    const contentDiv = document.createElement('div');
    contentDiv.className = 'service-content';
    
    const title = document.createElement('h3');
    title.textContent = service.title;
    contentDiv.appendChild(title);
    
    if (service.description) {
        const desc = document.createElement('p');
        desc.textContent = service.description;
        contentDiv.appendChild(desc);
    }
    
    if (service.hasButton) {
        const button = document.createElement('span');
        button.className = 'service-btn';
        button.textContent = 'Узнать больше';
        contentDiv.appendChild(button);
        
        button.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification(`Переход к услуге: ${service.title}`);
        });
    }

    item.appendChild(bgDiv);
    item.appendChild(contentDiv);
    
    // Обработчик клика на карточку услуги
    item.addEventListener('click', (e) => {
        e.preventDefault();
        showServiceDetails(service);
    });
    
    return item;
}

function showServiceDetails(service) {
    console.log('Selected service:', service);
    showNotification(`Открыта услуга: ${service.title}`);
}

// Апартаменты
// Apartments Functionality
function initApartments() {
    const apartmentsData = [
        {
            id: 4536,
            img: './img/Rectangle 2.1.png',
            title: 'Апартаменты в «башне ОКО»',
            lot: 'Лот № 4536',
            price: '25 600 000',
            area: 'Площадь 70 м²',
            pricePerM2: '365 714 ₽ за м²',
            floor: 'Этаж 52',
            fullPrice: 25600000,
            description: 'Просторные апартаменты с панорамным видом на город. Современная отделка, высокие потолки, панорамные окна.',
            features: ['Панорамные окна', 'Вид на город', 'Высокие потолки', 'Современная кухня', 'Система умный дом']
        },
        {
            id: 4547,
            img: './img/Rectangle 2.1 (1).png',
            title: 'Апартаменты в «башне Империя»',
            lot: 'Лот № 4547',
            price: '27 900 000',
            area: 'Площадь 62 м²',
            pricePerM2: '420 000 ₽ за м²',
            floor: 'Этаж 35',
            fullPrice: 27900000,
            description: 'Элегантные апартаменты в знаменитой башне Империя. Качественная отделка, просторная планировка.',
            features: ['Вид на Москву-реку', 'Панорамное остекление', 'Итальянская мебель', 'Теплые полы']
        },
        {
            id: 4548,
            img: './img/Rectangle 2.1 (2).png',
            title: 'Апартаменты в «Neva Towers»',
            lot: 'Лот № 4548',
            price: '19 000 000',
            area: 'Площадь 40 м²',
            pricePerM2: '475 000 ₽ за м²',
            floor: 'Этаж 16',
            fullPrice: 19000000,
            description: 'Современные апартаменты в одном из самых технологичных комплексов Москва-Сити.',
            features: ['Смарт-системы', 'Фитнес-центр', 'Консьерж-сервис', 'Подземный паркинг']
        },
        {
            id: 4549,
            img: './img/Rectangle 2.1 (3).png',
            title: 'Апартаменты в комплексе «Федерация»',
            lot: 'Лот № 4549',
            price: '59 500 000',
            area: 'Площадь 110 м²',
            pricePerM2: '540 909 ₽ за м²',
            floor: 'Этаж 84',
            fullPrice: 59500000,
            description: 'Эксклюзивные апартаменты на высоких этажах с видом на всю Москву.',
            features: ['Вид на 360°', 'Private лифт', 'Камин', 'Джакузи']
        },
        {
            id: 4550,
            img: './img/Rectangle 2.1 (4).png',
            title: 'Апартаменты в «башне ОКО»',
            lot: 'Лот № 4550',
            price: '34 900 000',
            area: 'Площадь 88 м²',
            pricePerM2: '396 590 ₽ за м²',
            floor: 'Этаж 29',
            fullPrice: 34900000,
            description: 'Просторная планировка, современный дизайн, высококачественные материалы отделки.',
            features: ['Open space', 'Гардеробная', 'Две санузла', 'Балкон']
        },
        {
            id: 4551,
            img: './img/Rectangle 2.1 (5).png',
            title: 'Апартаменты в «Город столиц»',
            lot: 'Лот № 4551',
            price: '28 400 000',
            area: 'Площадь 57 м²',
            pricePerM2: '498 245 ₽ за м²',
            floor: 'Этаж 48',
            fullPrice: 28400000,
            description: 'Уютные апартаменты с продуманной планировкой и качественной отделкой.',
            features: ['Французские окна', 'Встроенная кухня', 'Климат-контроль', 'Видеодомофон']
        },
        {
            id: 4552,
            img: './img/Rectangle 2.1 (6).png',
            title: 'Апартаменты в «башне ОКО» (премиум)',
            lot: 'Лот № 4552',
            price: '38 200 000',
            area: 'Площадь 69 м²',
            pricePerM2: '553 623 ₽ за м²',
            floor: 'Этаж 58',
            fullPrice: 38200000,
            description: 'Премиальные апартаменты с улучшенной отделкой и панорамным видом.',
            features: ['Панорамный вид', 'Премиум отделка', 'Система умный дом', 'Гардеробная']
        },
        {
            id: 4553,
            img: './img/Rectangle 2.1 (7).png',
            title: 'Апартаменты в «башне Империя» (люкс)',
            lot: 'Лот № 4553',
            price: '41 000 000',
            area: 'Площадь 74 м²',
            pricePerM2: '554 054 ₽ за м²',
            floor: 'Этаж 41',
            fullPrice: 41000000,
            description: 'Люксовые апартаменты с эксклюзивной отделкой и видом на Москву-реку.',
            features: ['Вид на реку', 'Люксовая отделка', 'Итальянская мебель', 'Теплые полы']
        },
        {
            id: 4554,
            img: './img/Rectangle 2.1 (8).png',
            title: 'Апартаменты в «Город столиц» (премиум)',
            lot: 'Лот № 4554',
            price: '53 200 000',
            area: 'Площадь 94 м²',
            pricePerM2: '565 957 ₽ за м²',
            floor: 'Этаж 59',
            fullPrice: 53200000,
            description: 'Просторные апартаменты премиум-класса с панорамным остеклением.',
            features: ['Панорамное остекление', 'Просторная планировка', 'Две спальни', 'Гардеробная']
        },
        {
            id: 4555,
            img: './img/Rectangle 2.1 (9).png',
            title: 'Апартаменты в «Neva Towers» (люкс)',
            lot: 'Лот № 4555',
            price: '89 900 000',
            area: 'Площадь 140 м²',
            pricePerM2: '642 142 ₽ за м²',
            floor: 'Этаж 61',
            fullPrice: 89900000,
            description: 'Эксклюзивные апартаменты люкс-класса с террасой и видом на город.',
            features: ['Терраса', 'Вид на город', 'Камин', 'Джакузи', 'Система умный дом']
        },
        {
            id: 4556,
            img: './img/Rectangle 2.1.png',
            title: 'Пентхаус в «башне Федерация»',
            lot: 'Лот № 4556',
            price: '120 000 000',
            area: 'Площадь 150 м²',
            pricePerM2: '800 000 ₽ за м²',
            floor: 'Этаж 95',
            fullPrice: 120000000,
            description: 'Эксклюзивный пентхаус с панорамным видом на город. Роскошная отделка, просторные террасы.',
            features: ['Панорамный вид', 'Эксклюзивная отделка', 'Террасы', 'Камин', 'Джакузи']
        },
        {
            id: 4557,
            img: './img/Rectangle 2.1 (1).png',
            title: 'Апартаменты в «Меркурий Сити Тауэр»',
            lot: 'Лот № 4557',
            price: '65 000 000',
            area: 'Площадь 95 м²',
            pricePerM2: '684 210 ₽ за м²',
            floor: 'Этаж 67',
            fullPrice: 65000000,
            description: 'Современные апартаменты в бизнес-центре. Удобная локация, качественная отделка.',
            features: ['Бизнес-класс', 'Удобная локация', 'Современная отделка', 'Паркинг']
        }
    ];

    let currentFilter = 'all';
    let currentPage = 1;
    const itemsPerPage = 6;
    let allApartments = apartmentsData;
    let currentApartments = [];
    let isLoading = false;

    // Initialize
    initFilters();
    updateFilterCounts();
    loadApartments();

    function initFilters() {
        const filterItems = document.querySelectorAll('.filter-item');
        
        filterItems.forEach(item => {
            item.addEventListener('click', function() {
                if (isLoading) return;
                
                const filter = this.getAttribute('data-filter');
                currentFilter = filter;
                currentPage = 1;
                
                // Update active filter
                filterItems.forEach(i => i.classList.remove('active'));
                this.classList.add('active');
                
                // Update selected filter text
                const filterText = this.querySelector('.filter-text').textContent;
                document.getElementById('selectedFilter').textContent = filterText;
                
                // Load filtered apartments
                loadApartments();
                
                // Scroll to apartments section
                document.querySelector('.apartments-section').scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            });
        });
    }

    function updateFilterCounts() {
        const filters = {
            'all': allApartments.length,
            '20-30': allApartments.filter(apt => apt.fullPrice >= 20000000 && apt.fullPrice <= 30000000).length,
            '30-50': allApartments.filter(apt => apt.fullPrice >= 30000000 && apt.fullPrice <= 50000000).length,
            '50-100': allApartments.filter(apt => apt.fullPrice >= 50000000 && apt.fullPrice <= 100000000).length,
            '100+': allApartments.filter(apt => apt.fullPrice > 100000000).length
        };

        Object.keys(filters).forEach(filter => {
            const countElement = document.getElementById(`count-${filter}`);
            if (countElement) {
                countElement.textContent = filters[filter];
            }
        });
    }

    function loadApartments() {
        if (isLoading) return;
        
        isLoading = true;
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        const btnText = loadMoreBtn.querySelector('.btn-text');
        const btnLoader = loadMoreBtn.querySelector('.btn-loader');
        
        // Show loading state
        loadMoreBtn.classList.add('loading');
        btnText.textContent = 'Загрузка...';
        btnLoader.style.display = 'block';
        
        // Simulate API call delay
        setTimeout(() => {
            const filteredApartments = filterApartments(currentFilter);
            currentApartments = filteredApartments;
            
            const apartmentsToShow = getApartmentsForPage(currentPage);
            const container = document.getElementById('apartmentsContainer');
            
            if (currentPage === 1) {
                // Clear container for first page
                container.innerHTML = '';
            }
            
            if (apartmentsToShow.length === 0 && currentPage === 1) {
                // Show no results
                showNoResults();
            } else {
                // Render apartments
                apartmentsToShow.forEach(apartment => {
                    const apartmentElement = createApartmentCard(apartment);
                    container.appendChild(apartmentElement);
                });
            }
            
            // Update stats
            updateStats();
            
            // Update load more button
            updateLoadMoreButton();
            
            // Hide loading state
            isLoading = false;
            loadMoreBtn.classList.remove('loading');
            btnText.textContent = getLoadMoreButtonText();
            btnLoader.style.display = 'none';
        }, 800);
    }

    function filterApartments(filter) {
        switch(filter) {
            case 'all':
                return allApartments;
            case '20-30':
                return allApartments.filter(apt => apt.fullPrice >= 20000000 && apt.fullPrice <= 30000000);
            case '30-50':
                return allApartments.filter(apt => apt.fullPrice >= 30000000 && apt.fullPrice <= 50000000);
            case '50-100':
                return allApartments.filter(apt => apt.fullPrice >= 50000000 && apt.fullPrice <= 100000000);
            case '100+':
                return allApartments.filter(apt => apt.fullPrice > 100000000);
            default:
                return allApartments;
        }
    }

    function getApartmentsForPage(page) {
        const startIndex = 0; // Always show from beginning for simplicity
        const endIndex = page * itemsPerPage;
        return currentApartments.slice(startIndex, endIndex);
    }

    function getTotalPages() {
        return Math.ceil(currentApartments.length / itemsPerPage);
    }

    function createApartmentCard(apartment) {
        const card = document.createElement('div');
        card.className = 'apartment-card';
        card.innerHTML = `
            <img src="${apartment.img}" alt="${apartment.title}" class="apartment-image"
                 onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI4MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjhmOGY4Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IiNjY2MiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7QotC+0LHQtSA8L3RleHQ+PC9zdmc+'">
            <div class="apartment-info">
                <h3 class="apartment-title">
                    <a href="#" class="apartment-link">${apartment.title}</a>
                </h3>
                <p class="apartment-lot">${apartment.lot}</p>
                <div class="apartment-details">
                    <h4 class="apartment-price">${apartment.price} ₽</h4>
                    <p class="apartment-area">${apartment.area}</p>
                </div>
                <div class="apartment-features">
                    <p class="apartment-price-m2">${apartment.pricePerM2}</p>
                    <p class="apartment-floor">${apartment.floor}</p>
                </div>
                <button class="apartment-button" data-id="${apartment.id}">
                    Назначить просмотр
                </button>
            </div>
        `;
        
        // Add click handlers
        const viewButton = card.querySelector('.apartment-button');
        viewButton.addEventListener('click', () => {
            openApartmentModal(apartment);
        });
        
        const titleLink = card.querySelector('.apartment-link');
        titleLink.addEventListener('click', (e) => {
            e.preventDefault();
            openApartmentModal(apartment);
        });
        
        return card;
    }

    function showNoResults() {
        const container = document.getElementById('apartmentsContainer');
        container.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">🏢</div>
                <h3>Апартаменты не найдены</h3>
                <p>Попробуйте изменить параметры фильтра или выбрать другую ценовую категорию.</p>
                <button class="btn-primary" onclick="resetApartmentsFilter()">Показать все апартаменты</button>
            </div>
        `;
    }

    function updateStats() {
        const shownCount = getApartmentsForPage(currentPage).length;
        const totalCount = currentApartments.length;
        
        document.getElementById('apartmentsFound').textContent = totalCount;
        document.getElementById('apartmentsShown').textContent = shownCount;
    }

    function updateLoadMoreButton() {
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        const loadMoreInfo = document.getElementById('loadMoreInfo');
        const shownCount = getApartmentsForPage(currentPage).length;
        const totalCount = currentApartments.length;
        const totalPages = getTotalPages();
        
        if (shownCount >= totalCount) {
            // All apartments shown
            loadMoreBtn.classList.add('close-mode');
            loadMoreBtn.querySelector('.btn-text').textContent = 'Свернуть';
            loadMoreInfo.textContent = `Показаны все ${totalCount} апартаментов`;
        } else {
            // More apartments available
            loadMoreBtn.classList.remove('close-mode');
            loadMoreBtn.querySelector('.btn-text').textContent = 'Показать еще';
            const remaining = totalCount - shownCount;
            loadMoreInfo.textContent = `Еще ${remaining} апартаментов`;
        }
        
        if (totalCount === 0) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'inline-flex';
        }
    }

    function getLoadMoreButtonText() {
        const shownCount = getApartmentsForPage(currentPage).length;
        const totalCount = currentApartments.length;
        
        if (shownCount >= totalCount) {
            return 'Свернуть';
        } else {
            return 'Показать еще';
        }
    }

    // Load more button event handler
    document.getElementById('loadMoreBtn').addEventListener('click', function() {
        if (isLoading) return;
        
        const shownCount = getApartmentsForPage(currentPage).length;
        const totalCount = currentApartments.length;
        
        if (shownCount >= totalCount) {
            // Close mode - reset to first page
            currentPage = 1;
            loadApartments();
            
            // Scroll to top of apartments
            document.querySelector('.apartments-grid').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        } else {
            // Load more mode
            currentPage++;
            loadApartments();
        }
    });

    // Reset filter function
    window.resetApartmentsFilter = function() {
        currentFilter = 'all';
        currentPage = 1;
        
        // Update UI
        document.querySelectorAll('.filter-item').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-filter') === 'all') {
                item.classList.add('active');
            }
        });
        
        document.getElementById('selectedFilter').textContent = 'Все апартаменты';
        loadApartments();
    };
}

// Initialize apartments when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initApartments();
});
// Направления деятельности
function initDirections() {
    const directionsData = [
        {
            title: "Аренда жилой недвижимости",
            manager: "Александр Смирнов",
            phone: "+7 (495) 199-19-99",
            link: "moscow@blitz.estate",
            icon: "img/img1.jpg" 
        },
        {
            title: "Продажа жилой недвижимости", 
            manager: "Мария Иванова",
            phone: "+7 (495) 199-19-98",
            link: "sale@blitz.estate",
            icon: "img/img2.jpg"
        },
        {
            title: "Аренда коммерческой недвижимости",
            manager: "Дмитрий Петров",
            phone: "+7 (495) 199-19-97", 
            link: "commercial@blitz.estate",
            icon: "img/img3.jpg"
        },
        {
            title: "Продажа коммерческой недвижимости",
            manager: "Анна Сидорова",
            phone: "+7 (495) 199-19-96",
            link: "commerce-sale@blitz.estate",
            icon: "img/img4.jpg"
        },
        {
            title: "Инвестиционные проекты",
            manager: "Сергей Козлов",
            phone: "+7 (495) 199-19-95",
            link: "invest@blitz.estate", 
            icon: "img/img5.jpg"
        },
        {
            title: "Юридическое сопровождение",
            manager: "Елена Николаева",
            phone: "+7 (495) 199-19-94",
            link: "legal@blitz.estate",
            icon: "img/img6.jpg"
        },
        {
            title: "Зарубежная недвижимость",
            manager: "Андрей Волков",
            phone: "+7 (495) 199-19-93",
            link: "international@blitz.estate",
            icon: "img/img7.jpg"
        },
        {
            title: "Элитная недвижимость",
            manager: "Ольга Белова",
            phone: "+7 (495) 199-19-92", 
            link: "premium@blitz.estate",
            icon: "img/img8.jpg"
        }
    ];
    
    const grid = document.querySelector('.directions-grid');
    if (!grid) {
        console.error('Directions grid not found!');
        return;
    }
    
    // Очищаем grid перед добавлением
    grid.innerHTML = '';
    
    directionsData.forEach(direction => {
        const card = createDirectionCard(direction);
        grid.appendChild(card);
    });
}

function createDirectionCard(direction) {
    const card = document.createElement('div');
    card.className = 'direction-card';
    card.innerHTML = `
        <div class="direction-content">
            <h3>${direction.title}</h3>
            <p class="direction-manager">Руководитель:</p>
            <p class="direction-name">${direction.manager}</p>
            <p class="direction-phone">${direction.phone}</p>
            <a href="mailto:${direction.link}" class="direction-link">${direction.link}</a>
        </div>
        <div class="direction-icon">
            <img src="${direction.icon}" alt="${direction.title}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzJBOEU0MiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjEyIiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkRJUjwvdGV4dD48L3N2Zz4='">
        </div>
    `;
    
    return card;
}
// Модальные окна
function initModals() {
    // Модальное окно апартамента
    const apartmentModal = document.getElementById('apartmentModal');
    const closeModal = document.querySelector('.modal-close');
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            if (apartmentModal) {
                apartmentModal.style.display = 'none';
            }
        });
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === apartmentModal) {
            apartmentModal.style.display = 'none';
        }
    });
    
    // Обработчик кнопки связи с агентом
    const contactBtn = document.querySelector('.modal-contact-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            const apartmentTitle = document.getElementById('modalTitle');
            if (apartmentTitle) {
                showNotification(`Запрос на связь с агентом по объекту: ${apartmentTitle.textContent}`);
            }
        });
    }
}

function openApartmentModal(apartment) {
    const modal = document.getElementById('apartmentModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalLot = document.getElementById('modalLot');
    const modalPrice = document.getElementById('modalPrice');
    const modalArea = document.getElementById('modalArea');
    const modalPricePerM2 = document.getElementById('modalPricePerM2');
    const modalFloor = document.getElementById('modalFloor');
    const modalDesc = document.getElementById('modalDesc');
    const modalFeatures = document.getElementById('modalFeatures');
    
    if (!modal) return;
    
    // Заполнение данных
    if (modalImage) modalImage.src = apartment.img;
    if (modalImage) modalImage.alt = apartment.title;
    if (modalTitle) modalTitle.textContent = apartment.title;
    if (modalLot) modalLot.textContent = apartment.lot;
    if (modalPrice) modalPrice.textContent = apartment.price + ' ₽';
    if (modalArea) modalArea.textContent = apartment.area;
    if (modalPricePerM2) modalPricePerM2.textContent = apartment.pricePerM2;
    if (modalFloor) modalFloor.textContent = apartment.floor;
    if (modalDesc) modalDesc.textContent = apartment.description;
    
    // Очистка и заполнение особенностей
    if (modalFeatures) {
        modalFeatures.innerHTML = '';
        apartment.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            modalFeatures.appendChild(li);
        });
    }
    
    // Показ модального окна
    modal.style.display = 'block';
}

// Формы обратной связи
function initContactForms() {
    // Обработчик кнопки "Заказать звонок"
    const callButtons = document.querySelectorAll('.btn-outline');
    callButtons.forEach(button => {
        if (button.textContent.includes('Заказать звонок')) {
            button.addEventListener('click', openCallbackPopup);
        }
    });
    
    // Обработчик кнопки "Задать вопрос"
    const questionButtons = document.querySelectorAll('.btn-primary');
    questionButtons.forEach(button => {
        if (button.textContent.includes('Задать вопрос')) {
            button.addEventListener('click', openQuestionForm);
        }
    });
}

function openCallbackPopup() {
    const popup = createPopup('Заказать звонок', `
        <form id="callbackForm">
            <input type="text" name="name" placeholder="Ваше имя" required>
            <input type="tel" name="phone" placeholder="Номер телефона" required>
            <textarea name="message" placeholder="Комментарий (необязательно)" rows="3"></textarea>
            <button type="submit" class="popup-send">Заказать звонок</button>
        </form>
    `);
    
    const form = popup.querySelector('#callbackForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        
        sendCallbackRequest(Object.fromEntries(formData))
            .then(data => {
                if (data.success) {
                    showNotification('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
                    closePopup(popup);
                } else {
                    showNotification('Ошибка при отправке заявки', 'error');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                showNotification('Ошибка соединения', 'error');
            });
    });
}

function openQuestionForm() {
    const popup = createPopup('Задать вопрос', `
        <form id="questionForm">
            <input type="text" name="name" placeholder="Ваше имя" required>
            <input type="email" name="email" placeholder="Ваш email" required>
            <input type="tel" name="phone" placeholder="Номер телефона">
            <textarea name="question" placeholder="Ваш вопрос" rows="5" required></textarea>
            <button type="submit" class="popup-send">Отправить вопрос</button>
        </form>
    `);
    
    const form = popup.querySelector('#questionForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Вопрос отправлен! Мы ответим вам в ближайшее время.');
        closePopup(popup);
    });
}

function createPopup(title, content) {
    const popup = document.createElement('div');
    popup.className = 'popup-overlay show';
    popup.innerHTML = `
        <div class="popup-content">
            <button class="popup-close">×</button>
            <h3>${title}</h3>
            ${content}
        </div>
    `;
    
    document.body.appendChild(popup);
    
    const closeBtn = popup.querySelector('.popup-close');
    closeBtn.addEventListener('click', () => closePopup(popup));
    
    popup.addEventListener('click', (e) => {
        if (e.target === popup) {
            closePopup(popup);
        }
    });
    
    return popup;
}

function closePopup(popup) {
    popup.classList.remove('show');
    setTimeout(() => {
        if (popup.parentElement) {
            popup.parentElement.removeChild(popup);
        }
    }, 300);
}

// API функции
async function sendCallbackRequest(formData) {
    try {
        const response = await fetch('/api/callback', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Ошибка отправки заявки:', error);
        return { success: false, error: 'Ошибка сети' };
    }
}

async function sendQuizResults(answers) {
    try {
        const response = await fetch('/api/quiz', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                answers,
                userInfo: {
                    timestamp: new Date().toISOString(),
                    userAgent: navigator.userAgent
                }
            })
        });
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Ошибка отправки теста:', error);
        return { success: false, error: 'Ошибка сети' };
    }
}

async function loadApartmentsFromServer(filter = 'all', page = 0) {
    try {
        const response = await fetch(`/api/apartments?filter=${filter}&page=${page}`);
        const data = await response.json();
        
        if (data.success) {
            return data.data;
        } else {
            console.error('Ошибка загрузки апартаментов:', data.error);
            return [];
        }
    } catch (error) {
        console.error('Ошибка сети:', error);
        return [];
    }
}

// Утилиты
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 50);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.parentElement.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Обработка ошибок изображений
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7QotC+0LHQtSA8L3RleHQ+PC9zdmc+';
            this.alt = 'Изображение не загружено';
        });
    });
});

// Lazy loading для изображений
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}