# 🚀 Инструкция по развертыванию лендинга

## 📁 Структура файлов

```
project/
├── landing.html              # Основной файл лендинга
├── assets/
│   ├── css/
│   │   └── landing-optimized.css  # Дополнительные стили
│   ├── js/
│   │   └── landing-enhanced.js    # Расширенная функциональность
│   ├── template/
│   │   ├── img/
│   │   │   ├── logo.svg
│   │   │   └── favicon/
│   │   └── css/
│   ├── upload/
│   │   ├── gallery/          # Фотографии посёлков
│   │   ├── logo/            # Логотипы посёлков
│   │   └── pdf/
│   └── cache_image/         # Оптимизированные изображения
├── README.md                # Документация
└── DEPLOYMENT.md           # Эта инструкция
```

## 🌐 Варианты развертывания

### 1. Простое развертывание (рекомендуется)

**Для быстрого запуска:**
1. Загрузите все файлы на любой веб-хостинг
2. Откройте `landing.html` в браузере
3. Все готово к работе!

**Подходящие хостинги:**
- GitHub Pages (бесплатно)
- Netlify (бесплатно)
- Vercel (бесплатно)
- Timeweb, Beget, REG.RU

### 2. Развертывание на GitHub Pages

```bash
# 1. Создайте репозиторий на GitHub
# 2. Клонируйте репозиторий
git clone https://github.com/username/landing-page.git
cd landing-page

# 3. Скопируйте файлы в репозиторий
cp -r /path/to/landing-files/* .

# 4. Переименуйте landing.html в index.html
mv landing.html index.html

# 5. Зафиксируйте изменения
git add .
git commit -m "Add landing page"
git push origin main

# 6. Включите GitHub Pages в настройках репозитория
```

### 3. Развертывание на Netlify

1. Зайдите на [netlify.com](https://netlify.com)
2. Перетащите папку с файлами в область "Deploy"
3. Переименуйте `landing.html` в `index.html`
4. Получите ссылку на сайт

### 4. Развертывание на Vercel

```bash
# 1. Установите Vercel CLI
npm i -g vercel

# 2. В папке с проектом
vercel

# 3. Следуйте инструкциям
```

## ⚙️ Настройка после развертывания

### 1. Аналитика

**Google Analytics:**
```html
<!-- Добавьте в <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

**Яндекс.Метрика:**
```html
<!-- Добавьте в <head> -->
<script type="text/javascript">
   (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
   m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
   (window, document, "script", "https://mc.yandex.ru/metrika/watch.js", "ym");

   ym(COUNTER_ID, "init", {
        clickmap:true,
        trackLinks:true,
        accurateTrackBounce:true,
        webvisor:true
   });
</script>
```

### 2. Настройка форм

**Для отправки на email:**
```javascript
// Замените в landing-enhanced.js
handleSubmission: function(e) {
    // Отправка через Formspree, Netlify Forms или другой сервис
    fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: new FormData(e.target)
    });
}
```

**Для интеграции с CRM:**
```javascript
// Добавьте webhook для вашей CRM
const webhookUrl = 'https://your-crm.com/webhook';
fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
});
```

### 3. SEO оптимизация

**Добавьте в <head>:**
```html
<!-- Open Graph -->
<meta property="og:title" content="Земельные участки в коттеджных посёлках от 2.6 млн">
<meta property="og:description" content="8 уникальных посёлков в Подмосковье. Рассрочка без %, ипотека. 45 минут от МКАД.">
<meta property="og:image" content="https://yoursite.com/assets/upload/gallery/foto-12.jpg">
<meta property="og:url" content="https://yoursite.com">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Земельные участки в коттеджных посёлках">
<meta name="twitter:description" content="8 уникальных посёлков в Подмосковье">

<!-- Structured Data -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "Девелопмент Групп «Земля МО»",
  "telephone": "+7 (958) 756-93-26",
  "address": {
    "@type": "PostalAddress",
    "addressRegion": "Московская область"
  }
}
</script>
```

## 🔧 Настройка серверной части

### 1. Обработка форм

**PHP скрипт (form-handler.php):**
```php
<?php
if ($_POST) {
    $name = $_POST['name'];
    $phone = $_POST['phone'];
    $email = $_POST['email'];
    $village = $_POST['village'];
    $comment = $_POST['comment'];
    
    // Отправка email
    $to = 'info@poselki-zmo.ru';
    $subject = 'Новая заявка с лендинга';
    $message = "Имя: $name\nТелефон: $phone\nEmail: $email\nПосёлок: $village\nКомментарий: $comment";
    
    mail($to, $subject, $message);
    
    // Ответ клиенту
    echo json_encode(['status' => 'success']);
}
?>
```

**Node.js скрипт:**
```javascript
const express = require('express');
const nodemailer = require('nodemailer');
const app = express();

app.use(express.json());

app.post('/api/form', (req, res) => {
    const { name, phone, email, village, comment } = req.body;
    
    // Отправка email
    const transporter = nodemailer.createTransporter({
        // Настройки SMTP
    });
    
    transporter.sendMail({
        to: 'info@poselki-zmo.ru',
        subject: 'Новая заявка',
        text: `Имя: ${name}\nТелефон: ${phone}\nEmail: ${email}\nПосёлок: ${village}\nКомментарий: ${comment}`
    });
    
    res.json({ status: 'success' });
});
```

### 2. Интеграция с CRM

**AmoCRM:**
```javascript
// Добавьте в landing-enhanced.js
const amoCRM = {
    sendLead: function(data) {
        fetch('https://your-domain.amocrm.ru/api/v4/leads', {
            method: 'POST',
            headers: {
                'Authorization': 'Bearer YOUR_TOKEN',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: data.name,
                phone: data.phone,
                custom_fields_values: [
                    {
                        field_id: 123456,
                        values: [{ value: data.village }]
                    }
                ]
            })
        });
    }
};
```

## 📊 Мониторинг и аналитика

### 1. Настройка целей в Google Analytics

1. Зайдите в GA4 → События → Создать событие
2. Настройте цели:
   - Просмотр каталога посёлков
   - Запуск квиза
   - Заполнение формы
   - Клик по телефону

### 2. Настройка в Яндекс.Метрике

1. Зайдите в Метрику → Цели
2. Создайте цели:
   - JavaScript-событие: form_submit
   - JavaScript-событие: cta_click
   - JavaScript-событие: quiz_start

### 3. A/B тестирование

**Варианты для тестирования:**
- Заголовки Hero-экрана
- Цвета CTA-кнопок
- Позиции форм
- Количество посёлков в каталоге

## 🚀 Оптимизация производительности

### 1. Сжатие изображений

```bash
# Установите ImageOptim или используйте онлайн-сервисы
# Оптимальные размеры:
# - Hero изображение: 1920x1080, WebP
# - Карточки посёлков: 400x300, WebP
# - Иконки: SVG
```

### 2. CDN настройка

```html
<!-- Подключите CDN для статических ресурсов -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
```

### 3. Кэширование

**Настройте .htaccess:**
```apache
# Кэширование статических файлов
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
    ExpiresByType image/png "access plus 1 month"
    ExpiresByType image/jpg "access plus 1 month"
    ExpiresByType image/jpeg "access plus 1 month"
    ExpiresByType image/gif "access plus 1 month"
    ExpiresByType image/svg+xml "access plus 1 month"
</IfModule>
```

## 🔒 Безопасность

### 1. Защита от спама

```javascript
// Добавьте reCAPTCHA
<script src="https://www.google.com/recaptcha/api.js"></script>
<div class="g-recaptcha" data-sitekey="YOUR_SITE_KEY"></div>
```

### 2. Валидация на сервере

```php
// Проверка на сервере
if (!preg_match('/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/', $phone)) {
    die('Неверный формат телефона');
}
```

## 📱 Мобильная оптимизация

### 1. Проверка в Google PageSpeed

1. Зайдите на [pagespeed.web.dev](https://pagespeed.web.dev)
2. Введите URL вашего сайта
3. Оптимизируйте согласно рекомендациям

### 2. Тестирование на устройствах

- iPhone (Safari)
- Android (Chrome)
- iPad (Safari)
- Планшеты Android

## 🎯 Запуск и мониторинг

### 1. Чек-лист перед запуском

- [ ] Все изображения загружаются
- [ ] Формы работают
- [ ] Телефон кликабельный
- [ ] Адаптивность на всех устройствах
- [ ] Аналитика настроена
- [ ] SSL сертификат установлен
- [ ] Скорость загрузки < 3 сек

### 2. Мониторинг после запуска

**Ежедневно:**
- Количество заявок
- Конверсия форм
- Источники трафика

**Еженедельно:**
- Анализ поведения пользователей
- Оптимизация слабых мест
- A/B тестирование

## 📞 Поддержка

При возникновении проблем:
1. Проверьте консоль браузера на ошибки
2. Убедитесь, что все файлы загружены
3. Проверьте настройки сервера
4. Обратитесь к разработчику

---

**Удачного запуска! 🚀**
