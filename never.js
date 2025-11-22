const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('.'));

// Данные апартаментов
const allApartments = [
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

// Хранилище для заявок и тестов
const callbacks = [];
const quizResults = [];

// API для обратного звонка
app.post('/api/callback', (req, res) => {
    try {
        const { name, phone, message } = req.body;
        
        // Валидация
        if (!name || !phone) {
            return res.status(400).json({ 
                success: false, 
                error: 'Все поля обязательны для заполнения' 
            });
        }

        // Проверка формата телефона
        const phoneRegex = /^[0-9+\-\s()]{10,15}$/;
        if (!phoneRegex.test(phone)) {
            return res.status(400).json({ 
                success: false, 
                error: 'Неверный формат телефона' 
            });
        }

        // Сохранение заявки
        const callbackRequest = {
            id: Date.now(),
            name,
            phone,
            message: message || '',
            createdAt: new Date(),
            status: 'new'
        };
        
        callbacks.push(callbackRequest);
        
        console.log('✅ Новая заявка на звонок:', callbackRequest);
        
        res.json({ 
            success: true, 
            message: 'Заявка успешно отправлена', 
            requestId: callbackRequest.id 
        });
        
    } catch (error) {
        console.error('❌ Ошибка при обработке заявки:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Внутренняя ошибка сервера' 
        });
    }
});

// API для результатов теста
app.post('/api/quiz', (req, res) => {
    try {
        const { answers, userInfo } = req.body;
        
        if (!answers) {
            return res.status(400).json({ 
                success: false, 
                error: 'Данные теста обязательны' 
            });
        }

        // Сохранение результатов
        const quizResult = {
            id: Date.now(),
            answers,
            userInfo,
            createdAt: new Date()
        };
        
        quizResults.push(quizResult);
        
        // Логика подбора недвижимости на основе ответов
        const recommendations = getRecommendations(answers);
        
        console.log('✅ Новый результат теста:', quizResult.id);
        
        res.json({ 
            success: true, 
            message: 'Результаты теста сохранены', 
            quizId: quizResult.id,
            recommendations
        });
        
    } catch (error) {
        console.error('❌ Ошибка при сохранении результатов теста:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Внутренняя ошибка сервера' 
        });
    }
});

// API для получения апартаментов
app.get('/api/apartments', (req, res) => {
    try {
        const { filter, page = 0, limit = 6 } = req.query;
        
        let filteredApartments = [...allApartments];
        
        // Фильтрация по цене
        if (filter && filter !== 'all') {
            switch(filter) {
                case '20-30':
                    filteredApartments = allApartments.filter(apartment => 
                        apartment.fullPrice >= 20000000 && apartment.fullPrice <= 30000000
                    );
                    break;
                case '30-50':
                    filteredApartments = allApartments.filter(apartment => 
                        apartment.fullPrice >= 30000000 && apartment.fullPrice <= 50000000
                    );
                    break;
                case '50-100':
                    filteredApartments = allApartments.filter(apartment => 
                        apartment.fullPrice >= 50000000 && apartment.fullPrice <= 100000000
                    );
                    break;
                case '100+':
                    filteredApartments = allApartments.filter(apartment => 
                        apartment.fullPrice > 100000000
                    );
                    break;
            }
        }
        
        // Пагинация
        const startIndex = parseInt(page) * parseInt(limit);
        const endIndex = startIndex + parseInt(limit);
        const paginatedApartments = filteredApartments.slice(0, endIndex);
        
        res.json({
            success: true,
            data: paginatedApartments,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: filteredApartments.length,
                hasMore: endIndex < filteredApartments.length
            }
        });
        
    } catch (error) {
        console.error('❌ Ошибка при получении апартаментов:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Внутренняя ошибка сервера' 
        });
    }
});

// API для получения деталей апартамента
app.get('/api/apartments/:id', (req, res) => {
    try {
        const { id } = req.params;
        const apartment = allApartments.find(apt => apt.id === parseInt(id));
        
        if (!apartment) {
            return res.status(404).json({ 
                success: false, 
                error: 'Апартамент не найден' 
            });
        }
        
        res.json({
            success: true,
            data: apartment
        });
        
    } catch (error) {
        console.error('❌ Ошибка при получении деталей апартамента:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Внутренняя ошибка сервера' 
        });
    }
});

// API для получения всех апартаментов (без пагинации)
app.get('/api/all-apartments', (req, res) => {
    try {
        res.json({
            success: true,
            data: allApartments,
            total: allApartments.length
        });
        
    } catch (error) {
        console.error('❌ Ошибка при получении всех апартаментов:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Внутренняя ошибка сервера' 
        });
    }
});

// API для получения статистики (админка)
app.get('/api/admin/stats', (req, res) => {
    try {
        const stats = {
            totalCallbacks: callbacks.length,
            totalQuizzes: quizResults.length,
            totalApartments: allApartments.length,
            recentCallbacks: callbacks.slice(-5),
            recentQuizzes: quizResults.slice(-3)
        };
        
        res.json({
            success: true,
            data: stats
        });
        
    } catch (error) {
        console.error('❌ Ошибка при получении статистики:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Внутренняя ошибка сервера' 
        });
    }
});

// Вспомогательные функции
function getRecommendations(answers) {
    // Логика подбора апартаментов на основе ответов в тесте
    let recommendedApartments = [];
    
    // Простая логика рекомендаций
    if (answers.question_1 && answers.question_1.answer === 'В России') {
        recommendedApartments = allApartments.filter(apt => apt.fullPrice <= 50000000);
    } else {
        recommendedApartments = allApartments.filter(apt => apt.fullPrice > 50000000);
    }
    
    return recommendedApartments.slice(0, 3); // Возвращаем топ-3 рекомендации
}

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        totalApartments: allApartments.length,
        totalCallbacks: callbacks.length
    });
});

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Обработка 404
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint not found'
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('🔥 Server Error:', error);
    res.status(500).json({
        success: false,
        error: 'Internal Server Error'
    });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log('🚀 Blitz Estate Server started!');
    console.log(`📍 Port: ${PORT}`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log(`🏢 Всего апартаментов: ${allApartments.length}`);
    console.log('📊 Endpoints:');
    console.log('   POST /api/callback - Заказ звонка');
    console.log('   POST /api/quiz - Сохранение теста');
    console.log('   GET /api/apartments - Получение апартаментов с фильтрацией');
    console.log('   GET /api/all-apartments - Все апартаменты');
    console.log('   GET /api/apartments/:id - Детали апартамента');
    console.log('   GET /api/admin/stats - Статистика');
    console.log('   GET /api/health - Health check');
});

module.exports = app;