const DB_URL = 'https://b4rbersh0p-default-rtdb.firebaseio.com';

const THEMES = {
    default: 'Классический (Золото + Огонь)',
    newyear: 'Новый год (Зима + Неон)',
    halloween: 'Хэллоуин (Тыква + Неон)',
    spring: 'Весна / Навруз (Изумруд)',
    vip: 'Премиум (VIP Золото)',
};

const I18N = {
    ru: {
        loginBtn: 'Вход',
        logoutBtn: 'Выйти',
        searchBarbersNav: 'Поиск барберов',
        barberPanelNav: 'Кабинет барбера',
        myProfileNav: 'Мой профиль',
        estPanelNav: 'Кабинет заведения',
        estPageNav: 'Страница заведения',
        adminPanelNav: 'Админ-панель',
        footerTagline: 'Онлайн-запись к барберам',
        heroBadge: 'Стиль • Скорость • Комфорт',
        heroTitle: 'Лучшие барберы рядом с вами',
        heroSub: 'Выбирайте мастера по фото работ, локации на карте и удобному времени.',
        welcomeTitle: 'Добро пожаловать',
        welcomeSub: 'Выберите роль для входа в систему:',
        tabClient: 'Клиент',
        tabBarber: 'Барбер',
        tabEst: 'Заведение',
        tabAdmin: 'Админ',
        anonBtn: 'Войти анонимно (без регистрации)',
        orText: 'или войдите по логину',
        clientLoginTitle: 'Вход в аккаунт',
        loginLabel: 'Логин',
        passwordLabel: 'Пароль',
        signInBtn: 'Войти',
        noAccountText: 'Нет аккаунта?',
        createAccountLink: 'Создать аккаунт',
        registerTitle: 'Создать аккаунт клиента',
        yourNameLabel: 'Ваше имя',
        phoneLabel: 'Телефон',
        registerBtn: 'Создать аккаунт',
        hasAccountText: 'Уже есть аккаунт?',
        backToLoginLink: 'Войти',
        barberLoginTitle: 'Вход для барбера',
        estLoginTitle: 'Вход для заведения',
        adminLoginTitle: 'Вход для администратора',
        clientDashboard: 'Личный кабинет клиента',
        nearbyTitle: 'Найти барбера поблизости',
        nearbySub: 'Включите GPS или выберите точку на карте — покажем 5 ближайших барберов.',
        enableGpsBtn: '📍 Включить GPS',
        openMapBtn: '🗺️ Открыть карту',
        recentBarbersTitle: 'Ваши последние барберы',
        noRecentBarbers: 'Вы ещё не записывались к барберам.',
        searchTitle: 'Поиск барберов и заведений',
        searchPlaceholder: 'Введите ник барбера или название заведения...',
        barbersHeading: 'Барберы',
        estsHeading: 'Заведения',
        noBarbersFound: 'Барберы не найдены.',
        noEstsFound: 'Заведения не найдены.',
        openProfileBtn: 'Открыть профиль',
        bookBtn: 'Записаться',
        openEstBtn: 'Открыть заведение',
        locationNotSet: 'Локация не выбрана',
        onDuty: 'На работе',
        offDuty: 'Не на работе',
        busy: 'Занят',
        free: 'Свободен',
        ageLabel: 'Возраст',
        expLabel: 'Стаж',
        locationLabel: 'Локация',
        notSpecified: 'Не указано',
        diplomasTitle: 'Дипломы и сертификаты',
        servicesTitle: 'Услуги и цены',
        noServicesYet: 'Барбер пока не добавил услуги.',
        showOnMapBtn: '🗺️ Показать на карте',
        bookingTitle: 'Запись к барберу',
        slotLabel: 'Время стрижки (выбрано барбером)',
        commentLabel: 'Комментарий (необязательно)',
        cancelBtn: 'Отмена',
        confirmBookingBtn: 'Подтвердить запись',
        mapModalTitle: 'Выбор локации на карте',
        mapModalViewTitle: 'Локация на карте',
        mapModalHint: 'Нажмите на карту, перетащите метку или включите GPS.',
        mapAddrLabel: 'Адрес / ориентир',
        mapConfirmBtn: 'Подтвердить локацию',
        barberCabinet: 'Кабинет барбера',
        personalGeoTitle: 'Личные данные, фото и локация',
        firstNameLabel: 'Имя',
        lastNameLabel: 'Фамилия',
        avatarLabel: 'Фото профиля (из галереи или папки)',
        choosePhotoBtn: '📷 Выбрать фото',
        choosePhotosBtn: '📷 Выбрать фото из галереи / папки',
        workPhotosLabel: 'Фото работ (из галереи или папки)',
        saveProfileBtn: 'Сохранить профиль',
        addBtn: 'Добавить',
        delBtn: 'Удалить',
        bookingsTitle: 'Записи клиентов',
        noBookings: 'Пока нет записей.',
        estCabinet: 'Кабинет заведения',
        estDataTitle: 'Данные, локация и фото заведения',
        estNameLabel: 'Название',
        estDescLabel: 'Описание',
        estMaxLabel: 'Максимум барберов',
        estPhotosLabel: 'Фотографии заведения (из галереи или папки)',
        saveBtn: 'Сохранить',
        estBarbersTitle: 'Барберы заведения',
        adminCabinet: 'Панель администратора',
        designThemesTitle: 'Дизайн и праздничные темы',
        themeLabel: 'Тема оформления',
        siteTitleLabel: 'Название сайта',
        bannerLabel: 'Праздничный баннер',
        applyDesignBtn: 'Применить дизайн',
        createUsersTitle: 'Регистрация админов, барберов и заведений',
        roleLabel: 'Роль',
        createAccountBtn: 'Создать аккаунт',
        statsTitle: 'Статистика',
        barberPhoneLabel: 'Номер телефона барбера',
        callBarberBtn: '📞 Позвонить',
        todayStatsTitle: 'Заработок и клиенты за сегодня',
        todayClientsLabel: 'Принято клиентов сегодня',
        todayEarningsLabel: 'Заработок за сегодня',
        totalEarningsLabel: 'Общий заработок',
        myClientsTitle: 'Мои клиенты (база барбера)',
        addClientBtn: 'Добавить клиента',
        noClientsYet: 'Вы пока не добавили клиентов.',
        manualOrderTitle: 'Добавить заказ вручную (без записи)',
        selectSavedClient: 'Выбрать из моих клиентов (необязательно)',
        serviceNameLabel: 'Услуга',
        servicePriceLabel: 'Цена',
        timeOptionalLabel: 'Время',
        markCompletedLabel: 'Клиент уже принят и оплатил',
        addOrderBtn: 'Добавить заказ',
        markDoneBtn: '✓ Принят',
        completedBadge: 'Принят',
        pendingBadge: 'Ожидает',
        manualBadge: 'Вручную',
        onlineBadge: 'Онлайн',
        ownerEarningsTitle: 'Заработок и клиенты барберов',
        totalTodayAll: 'Итого по всем сегодня',
        qrShareTitle: 'QR-код и ссылка на вашу страницу',
        qrShareSub: 'Покажите QR-код клиенту или скачайте его для визиток, зеркала и соцсетей.',
        downloadQrBtn: '📥 Скачать QR-код',
        copyLinkBtn: '📋 Скопировать ссылку',
        shareBtn: '📤 Поделиться',
        linkCopiedMsg: 'Ссылка скопирована!',
    },
    uz: {
        loginBtn: 'Kirish',
        logoutBtn: 'Chiqish',
        searchBarbersNav: 'Barber qidirish',
        barberPanelNav: 'Barber kabineti',
        myProfileNav: 'Mening profilim',
        estPanelNav: 'Barberxona kabineti',
        estPageNav: 'Barberxona sahifasi',
        adminPanelNav: 'Admin paneli',
        footerTagline: 'Barberlarga onlayn yozilish',
        heroBadge: 'Uslub • Tezlik • Qulaylik',
        heroTitle: 'Eng yaxshi barberlar yoningizda',
        heroSub: 'Ish rasmlari, xaritadagi joylashuv va qulay vaqt bo‘yicha usta tanlang.',
        welcomeTitle: 'Xush kelibsiz',
        welcomeSub: 'Tizimga kirish turini tanlang:',
        tabClient: 'Mijoz',
        tabBarber: 'Barber',
        tabEst: 'Barberxona',
        tabAdmin: 'Admin',
        anonBtn: 'Anonim kirish (ro‘yxatdan o‘tmasdan)',
        orText: 'yoki login bilan kiring',
        clientLoginTitle: 'Akkauntga kirish',
        loginLabel: 'Login',
        passwordLabel: 'Parol',
        signInBtn: 'Kirish',
        noAccountText: 'Akkauntingiz yo‘qmi?',
        createAccountLink: 'Akkaunt yaratish',
        registerTitle: 'Mijoz akkauntini yaratish',
        yourNameLabel: 'Ismingiz',
        phoneLabel: 'Telefon',
        registerBtn: 'Akkaunt yaratish',
        hasAccountText: 'Akkauntingiz bormi?',
        backToLoginLink: 'Kirish',
        barberLoginTitle: 'Barber uchun kirish',
        estLoginTitle: 'Barberxona uchun kirish',
        adminLoginTitle: 'Administrator uchun kirish',
        clientDashboard: 'Mijoz kabineti',
        nearbyTitle: 'Yaqin atrofdagi barberni topish',
        nearbySub: 'GPS ni yoqing yoki xaritadan nuqta tanlang — eng yaqin 5 ta barberni ko‘rsatamiz.',
        enableGpsBtn: '📍 GPS ni yoqish',
        openMapBtn: '🗺️ Xaritani ochish',
        recentBarbersTitle: 'Oxirgi barberlaringiz',
        noRecentBarbers: 'Siz hali barberga yozilmagansiz.',
        searchTitle: 'Barber va barberxonalarni qidirish',
        searchPlaceholder: 'Barber niki yoki barberxona nomini kiriting...',
        barbersHeading: 'Barberlar',
        estsHeading: 'Barberxonalar',
        noBarbersFound: 'Barberlar topilmadi.',
        noEstsFound: 'Barberxonalar topilmadi.',
        openProfileBtn: 'Profilni ochish',
        bookBtn: 'Yozilish',
        openEstBtn: 'Barberxonani ochish',
        locationNotSet: 'Joylashuv tanlanmagan',
        onDuty: 'Ishda',
        offDuty: 'Ishda emas',
        busy: 'Band',
        free: 'Bo‘sh',
        ageLabel: 'Yosh',
        expLabel: 'Tajriba',
        locationLabel: 'Manzil',
        notSpecified: 'Ko‘rsatilmagan',
        diplomasTitle: 'Diplom va sertifikatlar',
        servicesTitle: 'Xizmatlar va narxlar',
        noServicesYet: 'Barber hali xizmat qo‘shmagan.',
        showOnMapBtn: '🗺️ Xaritada ko‘rish',
        bookingTitle: 'Barberga yozilish',
        slotLabel: 'Sartarosh vaqti',
        commentLabel: 'Izoh (ixtiyoriy)',
        cancelBtn: 'Bekor qilish',
        confirmBookingBtn: 'Yozilishni tasdiqlash',
        mapModalTitle: 'Xaritadan joylashuvni tanlash',
        mapModalViewTitle: 'Xaritadagi joylashuv',
        mapModalHint: 'Xaritaga bosing, belgini suring yoki GPS ni yoqing.',
        mapAddrLabel: 'Manzil / mo‘ljal',
        mapConfirmBtn: 'Joylashuvni tasdiqlash',
        barberCabinet: 'Barber kabineti',
        personalGeoTitle: 'Shaxsiy ma’lumotlar, rasm va joylashuv',
        firstNameLabel: 'Ism',
        lastNameLabel: 'Familiya',
        avatarLabel: 'Profil rasmi (galereya yoki papkadan)',
        choosePhotoBtn: '📷 Rasm tanlash',
        choosePhotosBtn: '📷 Galereya / papkadan rasm tanlash',
        workPhotosLabel: 'Ishlar rasmi (galereya yoki papkadan)',
        saveProfileBtn: 'Profilni saqlash',
        addBtn: 'Qo‘shish',
        delBtn: 'O‘chirish',
        bookingsTitle: 'Mijozlar yozuvlari',
        noBookings: 'Hozircha yozuvlar yo‘q.',
        estCabinet: 'Barberxona kabineti',
        estDataTitle: 'Ma’lumotlar, joylashuv va rasmlar',
        estNameLabel: 'Nomi',
        estDescLabel: 'Tavsif',
        estMaxLabel: 'Maksimal barberlar soni',
        estPhotosLabel: 'Barberxona rasmlari (galereya yoki papkadan)',
        saveBtn: 'Saqlash',
        estBarbersTitle: 'Barberxona ustalari',
        adminCabinet: 'Administrator paneli',
        designThemesTitle: 'Dizayn va bayram mavzulari',
        themeLabel: 'Mavzu',
        siteTitleLabel: 'Sayt nomi',
        bannerLabel: 'Bayram banneri',
        applyDesignBtn: 'Dizaynni qo‘llash',
        createUsersTitle: 'Admin, barber va barberxona yaratish',
        roleLabel: 'Rol',
        createAccountBtn: 'Akkaunt yaratish',
        statsTitle: 'Statistika',
        barberPhoneLabel: 'Barber telefon raqami',
        callBarberBtn: '📞 Qo‘ng‘iroq qilish',
        todayStatsTitle: 'Bugungi daromad va mijozlar',
        todayClientsLabel: 'Bugun qabul qilingan mijozlar',
        todayEarningsLabel: 'Bugungi daromad',
        totalEarningsLabel: 'Umumiy daromad',
        myClientsTitle: 'Mening mijozlarim',
        addClientBtn: 'Mijoz qo‘shish',
        noClientsYet: 'Hozircha mijozlar qo‘shilmagan.',
        manualOrderTitle: 'Qo‘lda buyurtma qo‘shish',
        selectSavedClient: 'Mijozlarimdan tanlash (ixtiyoriy)',
        serviceNameLabel: 'Xizmat',
        servicePriceLabel: 'Narxi',
        timeOptionalLabel: 'Vaqt',
        markCompletedLabel: 'Mijoz qabul qilindi va to‘ladi',
        addOrderBtn: 'Buyurtma qo‘shish',
        markDoneBtn: '✓ Qabul qilindi',
        completedBadge: 'Qabul qilindi',
        pendingBadge: 'Kutilmoqda',
        manualBadge: 'Qo‘lda',
        onlineBadge: 'Onlayn',
        ownerEarningsTitle: 'Barberlar daromadi va mijozlari',
        totalTodayAll: 'Bugungi jami',
        qrShareTitle: 'Sahifangiz uchun QR-kod va havola',
        qrShareSub: 'Mijozlarga QR-kodni ko‘rsating yoki vizitka va ijtimoiy tarmoqlar uchun yuklab oling.',
        downloadQrBtn: '📥 QR-kodni yuklab olish',
        copyLinkBtn: '📋 Havolani nusxalash',
        shareBtn: '📤 Ulashish',
        linkCopiedMsg: 'Havola nusxalandi!',
    },
    en: {
        loginBtn: 'Sign In',
        logoutBtn: 'Log Out',
        searchBarbersNav: 'Find Barbers',
        barberPanelNav: 'Barber Panel',
        myProfileNav: 'My Profile',
        estPanelNav: 'Shop Panel',
        estPageNav: 'Shop Page',
        adminPanelNav: 'Admin Panel',
        footerTagline: 'Online Barber Booking',
        heroBadge: 'Style • Speed • Comfort',
        heroTitle: 'Top Barbers Near You',
        heroSub: 'Choose a master by work photos, map location, and available time slots.',
        welcomeTitle: 'Welcome',
        welcomeSub: 'Choose how you want to sign in:',
        tabClient: 'Client',
        tabBarber: 'Barber',
        tabEst: 'Barbershop',
        tabAdmin: 'Admin',
        anonBtn: 'Continue Anonymously',
        orText: 'or sign in with credentials',
        clientLoginTitle: 'Client Sign In',
        loginLabel: 'Username',
        passwordLabel: 'Password',
        signInBtn: 'Sign In',
        noAccountText: 'Don’t have an account?',
        createAccountLink: 'Create Account',
        registerTitle: 'Create Client Account',
        yourNameLabel: 'Your Name',
        phoneLabel: 'Phone',
        registerBtn: 'Create Account',
        hasAccountText: 'Already have an account?',
        backToLoginLink: 'Sign In',
        barberLoginTitle: 'Barber Sign In',
        estLoginTitle: 'Barbershop Sign In',
        adminLoginTitle: 'Admin Sign In',
        clientDashboard: 'Client Dashboard',
        nearbyTitle: 'Find Nearest Barbers',
        nearbySub: 'Enable GPS or pick a point on the map to see the 5 closest barbers.',
        enableGpsBtn: '📍 Enable GPS',
        openMapBtn: '🗺️ Open Map',
        recentBarbersTitle: 'Your Recent Barbers',
        noRecentBarbers: 'You haven’t booked any barbers yet.',
        searchTitle: 'Search Barbers & Shops',
        searchPlaceholder: 'Search by barber username or shop name...',
        barbersHeading: 'Barbers',
        estsHeading: 'Barbershops',
        noBarbersFound: 'No barbers found.',
        noEstsFound: 'No shops found.',
        openProfileBtn: 'Open Profile',
        bookBtn: 'Book Now',
        openEstBtn: 'Open Shop',
        locationNotSet: 'Location not selected',
        onDuty: 'On Duty',
        offDuty: 'Off Duty',
        busy: 'Busy',
        free: 'Available',
        ageLabel: 'Age',
        expLabel: 'Experience',
        locationLabel: 'Location',
        notSpecified: 'Not specified',
        diplomasTitle: 'Diplomas & Certificates',
        servicesTitle: 'Services & Prices',
        noServicesYet: 'No services added yet.',
        showOnMapBtn: '🗺️ Show on Map',
        bookingTitle: 'Book Appointment',
        slotLabel: 'Time Slot',
        commentLabel: 'Comment (optional)',
        cancelBtn: 'Cancel',
        confirmBookingBtn: 'Confirm Booking',
        mapModalTitle: 'Pick Location on Map',
        mapModalViewTitle: 'Location on Map',
        mapModalHint: 'Tap the map, drag the pin, or enable GPS.',
        mapAddrLabel: 'Address / Landmark',
        mapConfirmBtn: 'Confirm Location',
        barberCabinet: 'Barber Dashboard',
        personalGeoTitle: 'Profile, Photos & Location',
        firstNameLabel: 'First Name',
        lastNameLabel: 'Last Name',
        avatarLabel: 'Profile Photo (from gallery or folder)',
        choosePhotoBtn: '📷 Choose Photo',
        choosePhotosBtn: '📷 Choose Photos from Gallery / Folder',
        workPhotosLabel: 'Work Photos (from gallery or folder)',
        saveProfileBtn: 'Save Profile',
        addBtn: 'Add',
        delBtn: 'Delete',
        bookingsTitle: 'Client Bookings',
        noBookings: 'No bookings yet.',
        estCabinet: 'Barbershop Dashboard',
        estDataTitle: 'Shop Info, Location & Photos',
        estNameLabel: 'Shop Name',
        estDescLabel: 'Description',
        estMaxLabel: 'Max Barbers',
        estPhotosLabel: 'Shop Photos (from gallery or folder)',
        saveBtn: 'Save',
        estBarbersTitle: 'Shop Barbers',
        adminCabinet: 'Admin Panel',
        designThemesTitle: 'Design & Themes',
        themeLabel: 'Theme',
        siteTitleLabel: 'Site Title',
        bannerLabel: 'Banner Text',
        applyDesignBtn: 'Apply Design',
        createUsersTitle: 'Create Admin, Barber & Shop Accounts',
        roleLabel: 'Role',
        createAccountBtn: 'Create Account',
        statsTitle: 'Statistics',
        barberPhoneLabel: 'Barber Phone Number',
        callBarberBtn: '📞 Call',
        todayStatsTitle: 'Today’s Clients & Earnings',
        todayClientsLabel: 'Clients Served Today',
        todayEarningsLabel: 'Today’s Earnings',
        totalEarningsLabel: 'Total Earnings',
        myClientsTitle: 'My Clients',
        addClientBtn: 'Add Client',
        noClientsYet: 'No saved clients yet.',
        manualOrderTitle: 'Add Walk-in / Manual Order',
        selectSavedClient: 'Pick from saved clients (optional)',
        serviceNameLabel: 'Service',
        servicePriceLabel: 'Price',
        timeOptionalLabel: 'Time',
        markCompletedLabel: 'Client served & paid',
        addOrderBtn: 'Add Order',
        markDoneBtn: '✓ Served',
        completedBadge: 'Served',
        pendingBadge: 'Pending',
        manualBadge: 'Walk-in',
        onlineBadge: 'Online',
        ownerEarningsTitle: 'Barbers Earnings & Clients',
        totalTodayAll: 'Total Today',
        qrShareTitle: 'Your Page QR Code & Link',
        qrShareSub: 'Show this QR code to clients or download it for business cards and social media.',
        downloadQrBtn: '📥 Download QR Code',
        copyLinkBtn: '📋 Copy Link',
        shareBtn: '📤 Share',
        linkCopiedMsg: 'Link copied!',
    }
};

let currentLang = localStorage.getItem('barber_lang') || 'ru';
let currentUser = JSON.parse(localStorage.getItem('barber_user') || 'null');
let siteSettings = { theme: 'default', site_title: 'BARBER PRO', banner_text: '' };

function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ru[key] || key;
}

function setLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    localStorage.setItem('barber_lang', lang);
    applyStaticTranslations();
    handleRoute();
}

function applyStaticTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
    const setText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    };
    setText('bmTitle', t('bookingTitle'));
    setText('bmNameLabel', t('yourNameLabel'));
    setText('bmPhoneLabel', t('phoneLabel'));
    setText('bmSlotLabel', t('slotLabel'));
    setText('bmCommentLabel', t('commentLabel'));
    setText('bmCancelBtn', t('cancelBtn'));
    setText('bookSubmitBtn', t('confirmBookingBtn'));
    setText('mapGpsBtn', t('enableGpsBtn'));
    setText('mapAddrLabel', t('mapAddrLabel'));
    setText('mapCancelBtn', t('cancelBtn'));
    setText('mapConfirmBtn', t('mapConfirmBtn'));
    setText('footerTagline', t('footerTagline'));
}

// --- Firebase RTDB REST helpers ---
async function dbGet(path) {
    const res = await fetch(`${DB_URL}/${path}.json`);
    return res.ok ? res.json() : null;
}

async function dbSet(path, data) {
    const res = await fetch(`${DB_URL}/${path}.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return res.ok ? res.json() : null;
}

async function dbPatch(path, data) {
    const res = await fetch(`${DB_URL}/${path}.json`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return res.ok ? res.json() : null;
}

async function dbPush(path, data) {
    const res = await fetch(`${DB_URL}/${path}.json`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return res.ok ? res.json() : null;
}

function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, s => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[s]));
}

function cleanPhoneHref(phone) {
    return String(phone || '').replace(/[^\d+]/g, '');
}

function parsePriceNumber(val) {
    const digits = String(val ?? '').replace(/[^\d]/g, '');
    return digits ? parseInt(digits, 10) : 0;
}

function formatMoney(num) {
    return Number(num || 0).toLocaleString('ru-RU');
}

function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function isBookingToday(bk) {
    if (!bk) return false;
    if (bk.date_key) return bk.date_key === getTodayKey();
    const todayRu = new Date().toLocaleDateString('ru-RU');
    return String(bk.created_at || '').startsWith(todayRu);
}

function computeBarberStats(barberId, bookingsObj) {
    const list = Object.values(bookingsObj || {}).filter(bk => bk && bk.barber_id === barberId);
    let todayClients = 0;
    let todayEarnings = 0;
    let totalEarnings = 0;
    for (const bk of list) {
        const isDone = bk.status === 'completed' || bk.source === 'manual';
        if (!isDone) continue;
        const price = parsePriceNumber(bk.service_price);
        totalEarnings += price;
        if (isBookingToday(bk)) {
            todayClients += 1;
            todayEarnings += price;
        }
    }
    return { todayClients, todayEarnings, totalEarnings };
}

// --- QR Code & Share Helpers ---
function getPublicPageUrl(hashPath) {
    return `${window.location.origin}${window.location.pathname}#${hashPath}`;
}

function renderQrSectionHtml(boxId, url, title, fileSlug) {
    return `
    <div class="card">
        <h2>🔗 ${esc(t('qrShareTitle'))}</h2>
        <p class="muted" style="margin-bottom:14px;">${esc(t('qrShareSub'))}</p>
        <div class="qr-card-wrap">
            <div class="qr-box" id="${esc(boxId)}"></div>
            <div style="flex:1; min-width:220px;">
                <div class="form-group">
                    <input type="text" value="${esc(url)}" readonly onclick="this.select()">
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" class="btn btn-sm" onclick="downloadQrCode('${esc(boxId)}', '${esc(fileSlug)}')">${esc(t('downloadQrBtn'))}</button>
                    <button type="button" class="btn btn-sm btn-outline" onclick="copyPublicLink('${esc(url)}')">${esc(t('copyLinkBtn'))}</button>
                    <button type="button" class="btn btn-sm btn-outline" onclick="sharePublicLink('${esc(url)}', '${esc(title)}')">${esc(t('shareBtn'))}</button>
                </div>
            </div>
        </div>
    </div>`;
}

function initQrCode(boxId, url) {
    const el = document.getElementById(boxId);
    if (!el) return;
    el.innerHTML = '';
    if (typeof QRCode !== 'undefined') {
        new QRCode(el, {
            text: url,
            width: 160,
            height: 160,
            colorDark: '#0f1115',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.M
        });
    } else {
        const img = document.createElement('img');
        img.width = 160;
        img.height = 160;
        img.alt = 'QR Code';
        img.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;
        el.appendChild(img);
    }
}

function downloadQrCode(boxId, fileSlug) {
    const el = document.getElementById(boxId);
    if (!el) return;
    const canvas = el.querySelector('canvas');
    const img = el.querySelector('img');
    const dataUrl = canvas ? canvas.toDataURL('image/png') : (img ? img.src : '');
    if (!dataUrl) return;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${fileSlug || 'barber-qr'}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
}

async function copyPublicLink(url) {
    try {
        await navigator.clipboard.writeText(url);
        flash('success', t('linkCopiedMsg'));
    } catch {
        prompt(t('copyLinkBtn'), url);
    }
}

async function sharePublicLink(url, title) {
    if (navigator.share) {
        try {
            await navigator.share({ title: title || 'BARBER PRO', url });
            return;
        } catch {
            // user cancelled or unsupported
        }
    }
    copyPublicLink(url);
}

function flash(type, msg) {
    const box = document.getElementById('flashBox');
    box.innerHTML = `<div class="alert alert-${type === 'success' ? 'success' : 'error'}">${esc(msg)}</div>`;
    setTimeout(() => { box.innerHTML = ''; }, 5000);
}

function saveUser(u) {
    currentUser = u;
    if (u) localStorage.setItem('barber_user', JSON.stringify(u));
    else localStorage.removeItem('barber_user');
}

function logout() {
    saveUser(null);
    navigate('home');
}

// --- Image Upload & Client-Side Compression (Gallery on Android / Folder on PC) ---
function compressImageFile(file, maxSize = 900, quality = 0.78) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('File read error'));
        reader.onload = ev => {
            const img = new Image();
            img.onerror = () => reject(new Error('Invalid image'));
            img.onload = () => {
                let w = img.width;
                let h = img.height;
                if (w > maxSize || h > maxSize) {
                    if (w > h) {
                        h = Math.round((h * maxSize) / w);
                        w = maxSize;
                    } else {
                        w = Math.round((w * maxSize) / h);
                        h = maxSize;
                    }
                }
                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);
                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    });
}

// --- Reusable GPS + Interactive Leaflet Map Picker ---
let _leafletMap = null;
let _leafletMarker = null;
let _mapTargetPrefix = null;
let _mapReadOnly = false;
let _mapPendingLat = 41.2995;
let _mapPendingLng = 69.2401;

async function reverseGeocode(lat, lng) {
    try {
        const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=${currentLang}`;
        const res = await fetch(url);
        if (!res.ok) return `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
        const data = await res.json();
        return data.display_name || `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
    } catch {
        return `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
    }
}

function updateLocationSummaryUI(prefix) {
    const addr = document.getElementById(`${prefix}_addr`)?.value || '';
    const lat = document.getElementById(`${prefix}_lat`)?.value || '';
    const lng = document.getElementById(`${prefix}_lng`)?.value || '';
    const box = document.getElementById(`${prefix}_loc_display`);
    if (!box) return;
    if (addr || (lat && lng)) {
        box.innerHTML = `<strong>📍 ${esc(addr || t('locationLabel'))}</strong>` +
            (lat && lng ? `<div class="muted" style="font-size:0.82rem;">GPS: ${esc(lat)}, ${esc(lng)}</div>` : '');
    } else {
        box.innerHTML = `<span class="muted">${esc(t('locationNotSet'))}</span>`;
    }
}

function detectGeoFor(prefix) {
    if (!navigator.geolocation) return alert('Геолокация не поддерживается.');
    navigator.geolocation.getCurrentPosition(async pos => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        document.getElementById(`${prefix}_lat`).value = lat.toFixed(6);
        document.getElementById(`${prefix}_lng`).value = lng.toFixed(6);
        const addr = await reverseGeocode(lat, lng);
        document.getElementById(`${prefix}_addr`).value = addr;
        updateLocationSummaryUI(prefix);
        flash('success', `GPS: ${addr}`);
    }, () => alert('Разрешите доступ к геолокации в настройках браузера/телефона.'));
}

function openLocationMapModal(prefix, viewLat = null, viewLng = null, viewAddr = '') {
    _mapTargetPrefix = prefix;
    _mapReadOnly = prefix === null;

    const existingLat = _mapReadOnly ? viewLat : parseFloat(document.getElementById(`${prefix}_lat`)?.value);
    const existingLng = _mapReadOnly ? viewLng : parseFloat(document.getElementById(`${prefix}_lng`)?.value);
    const existingAddr = _mapReadOnly ? viewAddr : (document.getElementById(`${prefix}_addr`)?.value || '');

    _mapPendingLat = Number.isFinite(existingLat) && existingLat !== 0 ? existingLat : 41.2995;
    _mapPendingLng = Number.isFinite(existingLng) && existingLng !== 0 ? existingLng : 69.2401;

    document.getElementById('mapModalTitle').textContent = _mapReadOnly ? t('mapModalViewTitle') : t('mapModalTitle');
    document.getElementById('mapModalHint').style.display = _mapReadOnly ? 'none' : 'block';
    document.getElementById('mapGpsBtn').style.display = _mapReadOnly ? 'none' : 'inline-flex';
    document.getElementById('mapConfirmBtn').style.display = _mapReadOnly ? 'none' : 'inline-flex';
    const addrInput = document.getElementById('mapModalAddress');
    addrInput.value = existingAddr;
    addrInput.readOnly = _mapReadOnly;
    document.getElementById('mapSelectedCoords').textContent = `${_mapPendingLat.toFixed(5)}, ${_mapPendingLng.toFixed(5)}`;

    document.getElementById('mapModal').classList.add('open');

    setTimeout(() => {
        if (typeof L === 'undefined') {
            flash('error', 'Карта не загрузилась (проверьте интернет). Используйте кнопку GPS.');
            return;
        }
        if (!_leafletMap) {
            _leafletMap = L.map('leafletMapBox').setView([_mapPendingLat, _mapPendingLng], 14);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap'
            }).addTo(_leafletMap);
            _leafletMarker = L.marker([_mapPendingLat, _mapPendingLng], { draggable: !_mapReadOnly }).addTo(_leafletMap);

            _leafletMap.on('click', async e => {
                if (_mapReadOnly) return;
                await setMapModalPoint(e.latlng.lat, e.latlng.lng);
            });
            _leafletMarker.on('dragend', async () => {
                if (_mapReadOnly) return;
                const pos = _leafletMarker.getLatLng();
                await setMapModalPoint(pos.lat, pos.lng);
            });
        } else {
            _leafletMap.invalidateSize();
            _leafletMap.setView([_mapPendingLat, _mapPendingLng], 14);
            _leafletMarker.setLatLng([_mapPendingLat, _mapPendingLng]);
            if (_leafletMarker.dragging) {
                if (_mapReadOnly) _leafletMarker.dragging.disable();
                else _leafletMarker.dragging.enable();
            }
        }
    }, 120);
}

async function setMapModalPoint(lat, lng) {
    _mapPendingLat = lat;
    _mapPendingLng = lng;
    if (_leafletMarker) _leafletMarker.setLatLng([lat, lng]);
    if (_leafletMap) _leafletMap.panTo([lat, lng]);
    document.getElementById('mapSelectedCoords').textContent = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
    const addr = await reverseGeocode(lat, lng);
    document.getElementById('mapModalAddress').value = addr;
}

function useGpsInMapModal() {
    if (!navigator.geolocation) return alert('Геолокация не поддерживается.');
    navigator.geolocation.getCurrentPosition(async pos => {
        await setMapModalPoint(pos.coords.latitude, pos.coords.longitude);
        if (_leafletMap) _leafletMap.setView([pos.coords.latitude, pos.coords.longitude], 16);
    }, () => alert('Разрешите доступ к геолокации.'));
}

function closeMapModal() {
    document.getElementById('mapModal').classList.remove('open');
}

function confirmMapLocation() {
    if (_mapTargetPrefix === 'client_nearest') {
        closeMapModal();
        showNearestByCoords(_mapPendingLat, _mapPendingLng);
        return;
    }
    if (_mapTargetPrefix) {
        document.getElementById(`${_mapTargetPrefix}_lat`).value = _mapPendingLat.toFixed(6);
        document.getElementById(`${_mapTargetPrefix}_lng`).value = _mapPendingLng.toFixed(6);
        document.getElementById(`${_mapTargetPrefix}_addr`).value = document.getElementById('mapModalAddress').value.trim();
        updateLocationSummaryUI(_mapTargetPrefix);
    }
    closeMapModal();
}

function renderLocationPickerWidget(prefix, addr, lat, lng) {
    const hasLoc = addr || (lat && lng);
    return `
    <div class="form-group">
        <label>${esc(t('locationLabel'))}</label>
        <input type="hidden" id="${prefix}_addr" value="${esc(addr || '')}">
        <input type="hidden" id="${prefix}_lat" value="${esc(lat || '')}">
        <input type="hidden" id="${prefix}_lng" value="${esc(lng || '')}">
        <div class="location-picker-box">
            <div id="${prefix}_loc_display">
                ${hasLoc
                    ? `<strong>📍 ${esc(addr || t('locationLabel'))}</strong>${lat && lng ? `<div class="muted" style="font-size:0.82rem;">GPS: ${esc(lat)}, ${esc(lng)}</div>` : ''}`
                    : `<span class="muted">${esc(t('locationNotSet'))}</span>`
                }
            </div>
            <div class="location-actions">
                <button type="button" class="btn btn-sm" onclick="detectGeoFor('${prefix}')">${esc(t('enableGpsBtn'))}</button>
                <button type="button" class="btn btn-sm btn-outline" onclick="openLocationMapModal('${prefix}')">${esc(t('openMapBtn'))}</button>
            </div>
        </div>
    </div>`;
}

// --- App Initialization ---
async function initApp() {
    document.getElementById('footerYear').textContent = new Date().getFullYear();
    applyStaticTranslations();

    let settings = await dbGet('settings');
    if (!settings) {
        settings = {
            theme: 'default',
            site_title: 'BARBER PRO',
            banner_text: 'Премиальный сервис записи к лучшим барберам'
        };
        await dbSet('settings', settings);
    }
    siteSettings = settings;
    applySettings();

    const admins = await dbGet('users/admins');
    if (!admins) {
        await dbSet('users/admins/admin', {
            id: 'admin',
            username: 'admin',
            password_plain: 'admin123',
            name: 'Главный Админ',
            role: 'admin'
        });
    }

    handleRoute();
    window.addEventListener('hashchange', handleRoute);
}

function applySettings() {
    document.body.className = `theme-${siteSettings.theme || 'default'}`;
    const title = siteSettings.site_title || 'BARBER PRO';
    document.title = title;
    const brandText = document.getElementById('brandText');
    if (brandText) brandText.textContent = title;
    document.getElementById('footerTitle').textContent = title;

    const banner = document.getElementById('siteBanner');
    if (siteSettings.banner_text) {
        banner.textContent = siteSettings.banner_text;
        banner.style.display = 'block';
    } else {
        banner.style.display = 'none';
    }
}

function renderNav() {
    const nav = document.getElementById('navLinks');
    if (!currentUser) {
        nav.innerHTML = `<a href="#home" class="btn btn-sm">${esc(t('loginBtn'))}</a>`;
        return;
    }
    let links = `<span class="muted">${esc(currentUser.name || currentUser.username)}</span>`;
    if (currentUser.role === 'client') {
        links += `<a href="#client" class="btn btn-sm btn-outline">${esc(t('searchBarbersNav'))}</a>`;
    } else if (currentUser.role === 'barber') {
        links += `<a href="#barber_panel" class="btn btn-sm btn-outline">${esc(t('barberPanelNav'))}</a>`;
        links += `<a href="#barber/${encodeURIComponent(currentUser.id)}" class="btn btn-sm btn-outline">${esc(t('myProfileNav'))}</a>`;
    } else if (currentUser.role === 'establishment') {
        links += `<a href="#est_panel" class="btn btn-sm btn-outline">${esc(t('estPanelNav'))}</a>`;
        links += `<a href="#est/${encodeURIComponent(currentUser.id)}" class="btn btn-sm btn-outline">${esc(t('estPageNav'))}</a>`;
    } else if (currentUser.role === 'admin') {
        links += `<a href="#admin" class="btn btn-sm btn-outline">${esc(t('adminPanelNav'))}</a>`;
    }
    links += `<button class="btn btn-sm btn-danger" onclick="logout()">${esc(t('logoutBtn'))}</button>`;
    nav.innerHTML = links;
}

function navigate(hash) {
    window.location.hash = hash;
}

async function handleRoute() {
    renderNav();
    const hash = window.location.hash.replace(/^#/, '') || 'home';
    const [route, param] = hash.split('/');

    if (route === 'home') {
        if (currentUser) {
            const map = { client: 'client', barber: 'barber_panel', establishment: 'est_panel', admin: 'admin' };
            return navigate(map[currentUser.role] || 'client');
        }
        return renderLogin();
    }
    if (route === 'client') return renderClientPage();
    if (route === 'barber' && param) return renderBarberProfile(decodeURIComponent(param));
    if (route === 'barber_panel') return renderBarberPanel();
    if (route === 'est' && param) return renderEstablishmentPublic(decodeURIComponent(param));
    if (route === 'est_panel') return renderEstablishmentPanel();
    if (route === 'admin') return renderAdminPanel();

    renderLogin();
}

// --- PAGE: LOGIN & REGISTRATION ---
function renderLogin() {
    document.getElementById('app').innerHTML = `
    <div class="hero-showcase">
        <div>
            <span class="badge badge-warning" style="margin-bottom:8px;">${esc(t('heroBadge'))}</span>
            <h1 style="margin-bottom:8px;">${esc(t('heroTitle'))}</h1>
            <p class="muted">${esc(t('heroSub'))}</p>
        </div>
        <div class="hero-gallery">
            <img src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=400&q=75" alt="Barber 1" onerror="this.style.display='none'">
            <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=400&q=75" alt="Barber 2" onerror="this.style.display='none'">
            <img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=400&q=75" alt="Barber 3" onerror="this.style.display='none'">
        </div>
    </div>

    <div class="card" style="max-width:540px; margin:10px auto;">
        <h1>${esc(t('welcomeTitle'))}</h1>
        <p class="muted" style="margin-bottom:16px;">${esc(t('welcomeSub'))}</p>
        <div class="tabs">
            <button type="button" class="tab-btn active" onclick="switchLoginTab('client', this)">${esc(t('tabClient'))}</button>
            <button type="button" class="tab-btn" onclick="switchLoginTab('barber', this)">${esc(t('tabBarber'))}</button>
            <button type="button" class="tab-btn" onclick="switchLoginTab('establishment', this)">${esc(t('tabEst'))}</button>
            <button type="button" class="tab-btn" onclick="switchLoginTab('admin', this)">${esc(t('tabAdmin'))}</button>
        </div>

        <div id="ltab-client" class="ltab">
            <button type="button" class="btn btn-outline btn-block" onclick="loginAnon()">🕶️ ${esc(t('anonBtn'))}</button>
            <div class="auth-divider">${esc(t('orText'))}</div>

            <div id="clientLoginBox">
                <h3>${esc(t('clientLoginTitle'))}</h3>
                <form onsubmit="handleLogin(event, 'client')">
                    <div class="form-group"><label>${esc(t('loginLabel'))}</label><input type="text" id="l_client_u" required></div>
                    <div class="form-group"><label>${esc(t('passwordLabel'))}</label><input type="password" id="l_client_p" required></div>
                    <button type="submit" class="btn btn-block">${esc(t('signInBtn'))}</button>
                </form>
                <div class="auth-switch-footer">
                    <span class="muted">${esc(t('noAccountText'))}</span>
                    <a href="javascript:void(0)" onclick="toggleClientAuthMode('register')" style="font-weight:700; margin-left:6px;">${esc(t('createAccountLink'))}</a>
                </div>
            </div>

            <div id="clientRegisterBox" style="display:none;">
                <h3>${esc(t('registerTitle'))}</h3>
                <form onsubmit="handleRegisterClient(event)">
                    <div class="form-group"><label>${esc(t('yourNameLabel'))}</label><input type="text" id="reg_name" required></div>
                    <div class="form-group"><label>${esc(t('phoneLabel'))}</label><input type="tel" id="reg_phone" placeholder="+998..."></div>
                    <div class="form-group"><label>${esc(t('loginLabel'))}</label><input type="text" id="reg_u" required></div>
                    <div class="form-group"><label>${esc(t('passwordLabel'))}</label><input type="password" id="reg_p" required></div>
                    <button type="submit" class="btn btn-block">${esc(t('registerBtn'))}</button>
                </form>
                <div class="auth-switch-footer">
                    <span class="muted">${esc(t('hasAccountText'))}</span>
                    <a href="javascript:void(0)" onclick="toggleClientAuthMode('login')" style="font-weight:700; margin-left:6px;">${esc(t('backToLoginLink'))}</a>
                </div>
            </div>
        </div>

        <div id="ltab-barber" class="ltab" style="display:none;">
            <h3>${esc(t('barberLoginTitle'))}</h3>
            <form onsubmit="handleLogin(event, 'barber')">
                <div class="form-group"><label>${esc(t('loginLabel'))}</label><input type="text" id="l_barber_u" required></div>
                <div class="form-group"><label>${esc(t('passwordLabel'))}</label><input type="password" id="l_barber_p" required></div>
                <button type="submit" class="btn btn-block">${esc(t('signInBtn'))}</button>
            </form>
        </div>

        <div id="ltab-establishment" class="ltab" style="display:none;">
            <h3>${esc(t('estLoginTitle'))}</h3>
            <form onsubmit="handleLogin(event, 'establishment')">
                <div class="form-group"><label>${esc(t('loginLabel'))}</label><input type="text" id="l_establishment_u" required></div>
                <div class="form-group"><label>${esc(t('passwordLabel'))}</label><input type="password" id="l_establishment_p" required></div>
                <button type="submit" class="btn btn-block">${esc(t('signInBtn'))}</button>
            </form>
        </div>

        <div id="ltab-admin" class="ltab" style="display:none;">
            <h3>${esc(t('adminLoginTitle'))}</h3>
            <form onsubmit="handleLogin(event, 'admin')">
                <div class="form-group"><label>${esc(t('loginLabel'))}</label><input type="text" id="l_admin_u" required></div>
                <div class="form-group"><label>${esc(t('passwordLabel'))}</label><input type="password" id="l_admin_p" required></div>
                <button type="submit" class="btn btn-block">${esc(t('signInBtn'))}</button>
            </form>
        </div>
    </div>`;
}

function toggleClientAuthMode(mode) {
    const loginBox = document.getElementById('clientLoginBox');
    const regBox = document.getElementById('clientRegisterBox');
    if (!loginBox || !regBox) return;
    if (mode === 'register') {
        loginBox.style.display = 'none';
        regBox.style.display = 'block';
    } else {
        regBox.style.display = 'none';
        loginBox.style.display = 'block';
    }
}

function switchLoginTab(role, btn) {
    document.querySelectorAll('.ltab').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(`ltab-${role}`).style.display = 'block';
    btn.classList.add('active');
}

function loginAnon() {
    saveUser({ id: 'anon_' + Date.now(), username: 'Гость', name: 'Гость', role: 'client', anonymous: true });
    navigate('client');
}

async function handleRegisterClient(e) {
    e.preventDefault();
    const name = document.getElementById('reg_name').value.trim();
    const phone = document.getElementById('reg_phone').value.trim();
    const username = document.getElementById('reg_u').value.trim();
    const password = document.getElementById('reg_p').value;
    const key = username.toLowerCase().replace(/[^a-z0-9_-]/g, '_');

    const existing = await dbGet(`users/clients/${key}`);
    if (existing) return flash('error', 'Такой логин уже занят.');

    const data = { id: key, username, password_plain: password, name, phone, role: 'client', recent_barbers: [] };
    await dbSet(`users/clients/${key}`, data);
    saveUser({ ...data, anonymous: false });
    flash('success', 'Регистрация прошла успешно!');
    navigate('client');
}

async function handleLogin(e, role) {
    e.preventDefault();
    const username = document.getElementById(`l_${role}_u`).value.trim();
    const password = document.getElementById(`l_${role}_p`).value;
    const paths = { client: 'users/clients', barber: 'users/barbers', establishment: 'users/establishments', admin: 'users/admins' };

    const all = (await dbGet(paths[role])) || {};
    let found = null;
    for (const [id, rec] of Object.entries(all)) {
        if ((rec.username || '').toLowerCase() === username.toLowerCase()) {
            found = { ...rec, id, role };
            break;
        }
    }

    if (!found || found.password_plain !== password) {
        return flash('error', 'Неверный логин или пароль.');
    }

    saveUser({ ...found, anonymous: false });
    const map = { client: 'client', barber: 'barber_panel', establishment: 'est_panel', admin: 'admin' };
    navigate(map[role]);
}

// --- PAGE: CLIENT ---
async function renderClientPage() {
    if (!currentUser || currentUser.role !== 'client') return navigate('home');
    const isAnon = !!currentUser.anonymous;
    const [barbersObj, estsObj] = await Promise.all([dbGet('users/barbers'), dbGet('users/establishments')]);
    const barbers = Object.entries(barbersObj || {}).map(([id, b]) => ({ ...b, id }));
    const ests = Object.entries(estsObj || {}).map(([id, e]) => ({ ...e, id }));

    let recentHtml = '';
    if (!isAnon) {
        const recentIds = (await dbGet(`users/clients/${currentUser.id}/recent_barbers`)) || [];
        const recentCards = recentIds
            .map(rid => barbers.find(b => b.id === rid))
            .filter(Boolean)
            .map(b => `
                <div class="card" style="margin:0;">
                    <h3>${esc(((b.first_name || '') + ' ' + (b.last_name || '')).trim() || b.username)}</h3>
                    <p class="muted">${esc(b.address || t('locationNotSet'))}</p>
                    <a href="#barber/${encodeURIComponent(b.id)}" class="btn btn-sm" style="margin-top:10px;">${esc(t('openProfileBtn'))}</a>
                </div>
            `).join('');

        recentHtml = `
        <div class="card">
            <h2>${esc(t('recentBarbersTitle'))}</h2>
            ${recentCards ? `<div class="grid">${recentCards}</div>` : `<p class="muted">${esc(t('noRecentBarbers'))}</p>`}
        </div>`;
    }

    window._allBarbersCache = barbers;
    window._allEstsCache = ests;

    document.getElementById('app').innerHTML = `
        <h1>${esc(t('clientDashboard'))}</h1>
        <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                <div><h2>${esc(t('nearbyTitle'))}</h2><p class="muted">${esc(t('nearbySub'))}</p></div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" class="btn btn-sm" onclick="findNearestBarbers()">${esc(t('enableGpsBtn'))}</button>
                    <button type="button" class="btn btn-sm btn-outline" onclick="openLocationMapModal('client_nearest')">${esc(t('openMapBtn'))}</button>
                </div>
            </div>
            <div id="nearestResults" class="grid" style="margin-top:16px; display:none;"></div>
        </div>
        ${recentHtml}
        <div class="card">
            <h2>${esc(t('searchTitle'))}</h2>
            <div style="display:flex; gap:10px; margin-bottom:18px;">
                <input type="text" id="searchQuery" placeholder="${esc(t('searchPlaceholder'))}" oninput="filterClientSearch()">
            </div>
            <h3>${esc(t('barbersHeading'))}</h3>
            <div id="barbersList" class="grid" style="margin-bottom:20px;"></div>
            <h3>${esc(t('estsHeading'))}</h3>
            <div id="estsList" class="grid"></div>
        </div>
    `;
    filterClientSearch();
}

function filterClientSearch() {
    const q = (document.getElementById('searchQuery')?.value || '').toLowerCase();
    const barbers = (window._allBarbersCache || []).filter(b =>
        (`${b.first_name || ''} ${b.last_name || ''} ${b.username || ''}`).toLowerCase().includes(q)
    );
    const ests = (window._allEstsCache || []).filter(e =>
        (`${e.name || ''} ${e.username || ''}`).toLowerCase().includes(q)
    );

    document.getElementById('barbersList').innerHTML = barbers.length
        ? barbers.map(b => `
            <div class="card" style="margin:0;">
                <div style="display:flex; align-items:center; gap:12px; margin-bottom:8px;">
                    ${b.avatar ? `<img src="${esc(b.avatar)}" class="avatar-preview" style="width:48px; height:48px;" alt="">` : ''}
                    <div>
                        <h3 style="margin-bottom:2px;">${esc(((b.first_name || '') + ' ' + (b.last_name || '')).trim() || b.username)}</h3>
                        <p class="muted">@${esc(b.username || b.id)}</p>
                    </div>
                </div>
                <p class="muted">📍 ${esc(b.address || t('locationNotSet'))}</p>
                <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
                    <a href="#barber/${encodeURIComponent(b.id)}" class="btn btn-sm">${esc(t('bookBtn'))}</a>
                    ${b.phone ? `<a href="tel:${esc(cleanPhoneHref(b.phone))}" class="btn btn-sm btn-call">${esc(t('callBarberBtn'))}</a>` : ''}
                </div>
            </div>`).join('')
        : `<p class="muted">${esc(t('noBarbersFound'))}</p>`;

    document.getElementById('estsList').innerHTML = ests.length
        ? ests.map(e => `
            <div class="card" style="margin:0;">
                <h3>${esc(e.name || e.username)}</h3>
                <p class="muted">📍 ${esc(e.address || t('locationNotSet'))}</p>
                <a href="#est/${encodeURIComponent(e.id)}" class="btn btn-sm btn-outline" style="margin-top:10px;">${esc(t('openEstBtn'))}</a>
            </div>`).join('')
        : `<p class="muted">${esc(t('noEstsFound'))}</p>`;
}

function haversine(lat1, lon1, lat2, lon2) {
    const R = 6371, dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function showNearestByCoords(uLat, uLng) {
    const sorted = (window._allBarbersCache || [])
        .filter(b => b.lat && b.lng)
        .map(b => ({ ...b, dist: haversine(uLat, uLng, Number(b.lat), Number(b.lng)) }))
        .sort((a, b) => a.dist - b.dist)
        .slice(0, 5);

    const box = document.getElementById('nearestResults');
    if (!box) return;
    box.style.display = 'grid';
    box.innerHTML = sorted.length
        ? sorted.map(b => `
            <div class="card" style="margin:0;">
                <h3>${esc(((b.first_name || '') + ' ' + (b.last_name || '')).trim() || b.username)}</h3>
                <p class="muted">${esc(b.address || t('locationNotSet'))}</p>
                <p style="color:var(--accent); font-weight:700;">~ ${b.dist.toFixed(1)} км</p>
                <a href="#barber/${encodeURIComponent(b.id)}" class="btn btn-sm" style="margin-top:8px;">${esc(t('openProfileBtn'))}</a>
            </div>`).join('')
        : `<p class="muted">${esc(t('noBarbersFound'))}</p>`;
}

function findNearestBarbers() {
    if (!navigator.geolocation) return alert('Геолокация не поддерживается.');
    navigator.geolocation.getCurrentPosition(pos => {
        showNearestByCoords(pos.coords.latitude, pos.coords.longitude);
    }, () => alert('Разрешите доступ к геолокации.'));
}

// --- PAGE: BARBER PUBLIC PROFILE ---
async function renderBarberProfile(barberId) {
    const b = await dbGet(`users/barbers/${barberId}`);
    if (!b) return flash('error', 'Барбер не найден.');

    window._currentBarberSlots = b.time_slots || [];
    const fullName = ((b.first_name || '') + ' ' + (b.last_name || '')).trim() || b.username;
    const diplomasHtml = (!b.hide_diplomas && (b.diplomas || []).length)
        ? `<div class="card"><h2>${esc(t('diplomasTitle'))}</h2><ul style="padding-left:20px;">${b.diplomas.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>`
        : '';

    const workPhotosHtml = (b.photos || []).length
        ? `<div class="card"><h2>${esc(t('workPhotosLabel'))}</h2><div class="photo-grid">${b.photos.map(u => `<img src="${esc(u)}" alt="">`).join('')}</div></div>`
        : '';

    const servicesHtml = (b.services || []).length
        ? b.services.map(s => `
            <div class="service-row">
                <div><strong>${esc(s.name)}</strong></div>
                <div style="display:flex; align-items:center; gap:14px;">
                    <span style="color:var(--accent); font-weight:700;">${esc(s.price)}</span>
                    <button class="btn btn-sm" onclick="openBookingModal('${esc(barberId)}', '${esc(s.name)}', '${esc(s.price)}')">${esc(t('bookBtn'))}</button>
                </div>
            </div>`).join('')
        : `<p class="muted">${esc(t('noServicesYet'))}</p>`;

    const mapBtn = (b.lat && b.lng)
        ? `<button type="button" class="btn btn-sm btn-outline" style="margin-top:8px;" onclick="openLocationMapModal(null, ${Number(b.lat)}, ${Number(b.lng)}, '${esc(b.address || '')}')">${esc(t('showOnMapBtn'))}</button>`
        : '';

    const callBtn = b.phone
        ? `<a href="tel:${esc(cleanPhoneHref(b.phone))}" class="btn btn-sm btn-call" style="margin-top:8px;">${esc(t('callBarberBtn'))}: ${esc(b.phone)}</a>`
        : '';

    document.getElementById('app').innerHTML = `
        <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
                <div style="display:flex; align-items:center; gap:14px;">
                    ${b.avatar ? `<img src="${esc(b.avatar)}" class="avatar-preview" alt="">` : ''}
                    <div><h1>${esc(fullName)}</h1><p class="muted">@${esc(b.username || barberId)}</p></div>
                </div>
                <div>
                    ${b.on_duty ? `<span class="badge badge-success">${esc(t('onDuty'))}</span>` : `<span class="badge badge-danger">${esc(t('offDuty'))}</span>`}
                    ${b.is_busy ? `<span class="badge badge-warning">${esc(t('busy'))}</span>` : `<span class="badge badge-success">${esc(t('free'))}</span>`}
                </div>
            </div>
            <div class="grid-2" style="margin-top:16px;">
                <div>
                    <p><strong>${esc(t('ageLabel'))}:</strong> ${esc(b.age || t('notSpecified'))}</p>
                    <p><strong>${esc(t('expLabel'))}:</strong> ${esc(b.experience || t('notSpecified'))}</p>
                    ${callBtn}
                </div>
                <div><p><strong>${esc(t('locationLabel'))}:</strong> ${esc(b.address || t('locationNotSet'))}</p>${mapBtn}</div>
            </div>
        </div>
        ${workPhotosHtml}
        ${diplomasHtml}
        <div class="card"><h2>${esc(t('servicesTitle'))}</h2>${servicesHtml}</div>
    `;
}

function openBookingModal(barberId, name, price) {
    document.getElementById('modalBarberId').value = barberId;
    document.getElementById('modalServiceName').value = name;
    document.getElementById('modalServicePrice').value = price;
    document.getElementById('modalServiceLabel').textContent = `${name} — ${price}`;
    document.getElementById('bookClientName').value = currentUser?.name || '';
    document.getElementById('bookClientPhone').value = currentUser?.phone || '';

    const select = document.getElementById('bookTimeSlot');
    const slots = window._currentBarberSlots || [];
    if (slots.length) {
        select.innerHTML = `<option value="">-- --</option>` + slots.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join('');
        document.getElementById('bookSubmitBtn').style.display = 'inline-flex';
    } else {
        select.innerHTML = `<option value="">--</option>`;
        document.getElementById('bookSubmitBtn').style.display = 'none';
    }
    document.getElementById('bookingModal').classList.add('open');
}

function closeBookingModal() {
    document.getElementById('bookingModal').classList.remove('open');
}

async function submitBooking(e) {
    e.preventDefault();
    const barberId = document.getElementById('modalBarberId').value;
    const serviceName = document.getElementById('modalServiceName').value;
    const servicePrice = document.getElementById('modalServicePrice').value;
    const clientName = document.getElementById('bookClientName').value.trim();
    const clientPhone = document.getElementById('bookClientPhone').value.trim();
    const timeSlot = document.getElementById('bookTimeSlot').value;
    const comment = document.getElementById('bookComment').value.trim();

    if (!timeSlot) return alert('Выберите время стрижки.');

    await dbPush('bookings', {
        barber_id: barberId,
        client_id: currentUser?.id || 'guest',
        client_name: clientName,
        client_phone: clientPhone,
        service_name: serviceName,
        service_price: servicePrice,
        time_slot: timeSlot,
        comment,
        source: 'online',
        status: 'pending',
        date_key: getTodayKey(),
        created_at: new Date().toLocaleString('ru-RU'),
    });

    if (currentUser && currentUser.role === 'client' && !currentUser.anonymous) {
        let recent = (await dbGet(`users/clients/${currentUser.id}/recent_barbers`)) || [];
        if (!recent.includes(barberId)) {
            recent.unshift(barberId);
            await dbSet(`users/clients/${currentUser.id}/recent_barbers`, recent.slice(0, 5));
        }
    }

    closeBookingModal();
    flash('success', `Вы успешно записались на «${serviceName}» в ${timeSlot}!`);
}

// --- PAGE: BARBER PANEL ---
window._barberAvatarDraft = '';
window._barberPhotosDraft = [];

async function renderBarberPanel() {
    if (!currentUser || currentUser.role !== 'barber') return navigate('home');
    const bid = currentUser.id;
    const [b, allBookings] = await Promise.all([dbGet(`users/barbers/${bid}`), dbGet('bookings')]);
    const barber = b || {};
    const services = barber.services || [];
    const slots = barber.time_slots || [];
    const myClients = barber.clients || [];
    const stats = computeBarberStats(bid, allBookings);
    const myBookings = Object.entries(allBookings || {})
        .filter(([, x]) => x && x.barber_id === bid)
        .map(([bkId, x]) => ({ ...x, _id: bkId }))
        .reverse();

    window._barberAvatarDraft = barber.avatar || '';
    window._barberPhotosDraft = Array.isArray(barber.photos) ? [...barber.photos] : [];
    window._barberClientsCache = myClients;
    window._barberServicesCache = services;

    const barberPublicUrl = getPublicPageUrl(`barber/${encodeURIComponent(bid)}`);
    const barberTitle = ((barber.first_name || '') + ' ' + (barber.last_name || '')).trim() || barber.username || bid;

    document.getElementById('app').innerHTML = `
        <h1>${esc(t('barberCabinet'))}</h1>
        <div class="card">
            <h2>${esc(t('todayStatsTitle'))}</h2>
            <div class="stats-row">
                <div class="stat-box">
                    <div class="muted">${esc(t('todayClientsLabel'))}</div>
                    <div class="stat-val">${stats.todayClients}</div>
                </div>
                <div class="stat-box">
                    <div class="muted">${esc(t('todayEarningsLabel'))}</div>
                    <div class="stat-val">${esc(formatMoney(stats.todayEarnings))}</div>
                </div>
                <div class="stat-box">
                    <div class="muted">${esc(t('totalEarningsLabel'))}</div>
                    <div class="stat-val">${esc(formatMoney(stats.totalEarnings))}</div>
                </div>
            </div>
        </div>
        <div class="grid-2">
            <div class="card">
                <h2>${esc(t('personalGeoTitle'))}</h2>
                <form onsubmit="saveBarberProfile(event)">
                    <div class="form-group">
                        <label>${esc(t('avatarLabel'))}</label>
                        <div class="photo-upload-box" style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
                            <div id="bp_avatar_preview"></div>
                            <input type="file" id="bp_avatar_file" accept="image/*" onchange="handleBarberAvatarFile(this)" hidden>
                            <label for="bp_avatar_file" class="btn btn-sm photo-upload-label">${esc(t('choosePhotoBtn'))}</label>
                            <button type="button" class="btn btn-sm btn-danger" id="bp_avatar_rm" onclick="removeBarberAvatar()" style="display:none;">${esc(t('delBtn'))}</button>
                        </div>
                    </div>

                    <div class="grid-2">
                        <div class="form-group"><label>${esc(t('firstNameLabel'))}</label><input type="text" id="bp_fn" value="${esc(barber.first_name || '')}"></div>
                        <div class="form-group"><label>${esc(t('lastNameLabel'))}</label><input type="text" id="bp_ln" value="${esc(barber.last_name || '')}"></div>
                    </div>
                    <div class="form-group">
                        <label>${esc(t('barberPhoneLabel'))}</label>
                        <input type="tel" id="bp_phone" placeholder="+998..." value="${esc(barber.phone || '')}">
                    </div>
                    <div class="grid-2">
                        <div class="form-group"><label>${esc(t('ageLabel'))}</label><input type="text" id="bp_age" value="${esc(barber.age || '')}"></div>
                        <div class="form-group"><label>${esc(t('expLabel'))}</label><input type="text" id="bp_exp" value="${esc(barber.experience || '')}"></div>
                    </div>

                    ${renderLocationPickerWidget('bp', barber.address, barber.lat, barber.lng)}

                    <div class="form-group">
                        <label>${esc(t('workPhotosLabel'))}</label>
                        <div class="photo-upload-box">
                            <input type="file" id="bp_photo_files" accept="image/*" multiple onchange="handleBarberPhotoFiles(this)" hidden>
                            <label for="bp_photo_files" class="btn btn-sm photo-upload-label">${esc(t('choosePhotosBtn'))}</label>
                            <div id="bp_photos_preview" class="photo-grid"></div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label><input type="checkbox" id="bp_duty" ${barber.on_duty ? 'checked' : ''}> ${esc(t('onDuty'))}</label>
                        <label><input type="checkbox" id="bp_busy" ${barber.is_busy ? 'checked' : ''}> ${esc(t('busy'))}</label>
                        <label><input type="checkbox" id="bp_hidedip" ${barber.hide_diplomas ? 'checked' : ''}> Скрыть блок дипломов</label>
                    </div>
                    <div class="form-group"><label>${esc(t('diplomasTitle'))}</label><textarea id="bp_dip" rows="2">${esc((barber.diplomas || []).join('\n'))}</textarea></div>
                    <button type="submit" class="btn btn-block">${esc(t('saveProfileBtn'))}</button>
                </form>
            </div>
            <div>
                <div class="card">
                    <h2>${esc(t('manualOrderTitle'))}</h2>
                    <form onsubmit="addManualOrder(event)">
                        ${myClients.length ? `
                        <div class="form-group">
                            <label>${esc(t('selectSavedClient'))}</label>
                            <select id="mo_client_pick" onchange="pickSavedClientForOrder(this.value)">
                                <option value="">-- --</option>
                                ${myClients.map((c, idx) => `<option value="${idx}">${esc(c.name)} (${esc(c.phone || '')})</option>`).join('')}
                            </select>
                        </div>` : ''}
                        <div class="grid-2">
                            <div class="form-group"><label>${esc(t('yourNameLabel'))}</label><input type="text" id="mo_name" required></div>
                            <div class="form-group"><label>${esc(t('phoneLabel'))}</label><input type="tel" id="mo_phone" placeholder="+998..."></div>
                        </div>
                        ${services.length ? `
                        <div class="form-group">
                            <label>${esc(t('servicesTitle'))}</label>
                            <select id="mo_srv_pick" onchange="onManualServiceSelect(this.value)">
                                <option value="">-- --</option>
                                ${services.map((s, idx) => `<option value="${idx}">${esc(s.name)} — ${esc(s.price)}</option>`).join('')}
                            </select>
                        </div>` : ''}
                        <div class="grid-2">
                            <div class="form-group"><label>${esc(t('serviceNameLabel'))}</label><input type="text" id="mo_srv_name" required></div>
                            <div class="form-group"><label>${esc(t('servicePriceLabel'))}</label><input type="text" id="mo_srv_price" placeholder="50 000" required></div>
                        </div>
                        <div class="form-group"><label>${esc(t('timeOptionalLabel'))}</label><input type="text" id="mo_time" value="${esc(new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }))}"></div>
                        <div class="form-group">
                            <label><input type="checkbox" id="mo_completed" checked> ${esc(t('markCompletedLabel'))}</label>
                        </div>
                        <button type="submit" class="btn btn-block">${esc(t('addOrderBtn'))}</button>
                    </form>
                </div>

                <div class="card">
                    <h2>${esc(t('myClientsTitle'))}</h2>
                    <form onsubmit="addBarberClient(event)" style="display:flex; gap:8px; margin-bottom:14px; flex-wrap:wrap;">
                        <input type="text" id="bc_name" placeholder="${esc(t('yourNameLabel'))}" style="flex:1;" required>
                        <input type="tel" id="bc_phone" placeholder="${esc(t('phoneLabel'))}" style="flex:1;">
                        <button type="submit" class="btn btn-sm">${esc(t('addClientBtn'))}</button>
                    </form>
                    ${myClients.length ? myClients.map((c, i) => `
                        <div class="service-row">
                            <div><strong>${esc(c.name)}</strong> ${c.phone ? `<span class="muted">(${esc(c.phone)})</span>` : ''}</div>
                            <div style="display:flex; gap:6px;">
                                ${c.phone ? `<a href="tel:${esc(cleanPhoneHref(c.phone))}" class="btn btn-sm btn-call">📞</a>` : ''}
                                <button type="button" class="btn btn-sm btn-danger" onclick="delBarberClient(${i})">${esc(t('delBtn'))}</button>
                            </div>
                        </div>`).join('') : `<p class="muted">${esc(t('noClientsYet'))}</p>`}
                </div>

                <div class="card">
                    <h2>${esc(t('servicesTitle'))}</h2>
                    <form onsubmit="addBarberService(event)" style="display:flex; gap:8px; margin-bottom:14px; flex-wrap:wrap;">
                        <input type="text" id="srv_name" placeholder="Стрижка" style="flex:2;" required>
                        <input type="text" id="srv_price" placeholder="50 000" style="flex:1;" required>
                        <button type="submit" class="btn btn-sm">${esc(t('addBtn'))}</button>
                    </form>
                    ${services.map((s, i) => `<div class="service-row"><span>${esc(s.name)} — <strong>${esc(s.price)}</strong></span><button class="btn btn-sm btn-danger" onclick="delBarberService(${i})">${esc(t('delBtn'))}</button></div>`).join('')}
                </div>
                <div class="card">
                    <h2>${esc(t('slotLabel'))}</h2>
                    <form onsubmit="addBarberSlot(event)" style="display:flex; gap:8px; margin-bottom:14px;">
                        <input type="text" id="slot_val" placeholder="14:00" required>
                        <button type="submit" class="btn btn-sm">${esc(t('addBtn'))}</button>
                    </form>
                    ${slots.map((s, i) => `<div class="service-row"><span>${esc(s)}</span><button class="btn btn-sm btn-danger" onclick="delBarberSlot(${i})">${esc(t('delBtn'))}</button></div>`).join('')}
                </div>
            </div>
        </div>
        ${renderQrSectionHtml('barberQrBox', barberPublicUrl, barberTitle, `qr-barber-${bid}`)}
        <div class="card">
            <h2>${esc(t('bookingsTitle'))}</h2>
            ${myBookings.length ? myBookings.map(bk => {
                const isDone = bk.status === 'completed' || bk.source === 'manual';
                const nextStatus = isDone ? 'pending' : 'completed';
                return `
                <div class="service-row" style="flex-wrap:wrap;">
                    <div>
                        <strong>${esc(bk.client_name)}</strong> ${bk.client_phone ? `(${esc(bk.client_phone)})` : ''} — ${esc(bk.service_name)} <strong>(${esc(bk.service_price || '0')})</strong> · ${esc(bk.time_slot || '')}
                        <div style="margin-top:4px; display:flex; gap:6px; flex-wrap:wrap;">
                            <span class="badge ${isDone ? 'badge-success' : 'badge-warning'}">${esc(isDone ? t('completedBadge') : t('pendingBadge'))}</span>
                            <span class="badge" style="background:rgba(255,255,255,0.08); color:var(--text-muted);">${esc(bk.source === 'manual' ? t('manualBadge') : t('onlineBadge'))}</span>
                            <span class="muted" style="font-size:0.82rem;">${esc(bk.created_at || '')}</span>
                        </div>
                        ${bk.comment ? `<div class="muted">${esc(bk.comment)}</div>` : ''}
                    </div>
                    <div style="display:flex; gap:6px; align-items:center;">
                        <button type="button" class="btn btn-sm ${isDone ? 'btn-outline' : ''}" onclick="toggleBookingStatus('${esc(bk._id)}', '${nextStatus}')">${isDone ? '↩' : esc(t('markDoneBtn'))}</button>
                        <button type="button" class="btn btn-sm btn-danger" onclick="deleteBooking('${esc(bk._id)}')">✕</button>
                    </div>
                </div>`;
            }).join('') : `<p class="muted">${esc(t('noBookings'))}</p>`}
        </div>
    `;

    renderBarberAvatarPreview();
    renderBarberPhotosPreview();
    initQrCode('barberQrBox', barberPublicUrl);
}

function renderBarberAvatarPreview() {
    const box = document.getElementById('bp_avatar_preview');
    const rmBtn = document.getElementById('bp_avatar_rm');
    if (!box) return;
    if (window._barberAvatarDraft) {
        box.innerHTML = `<img src="${esc(window._barberAvatarDraft)}" class="avatar-preview" alt="">`;
        if (rmBtn) rmBtn.style.display = 'inline-flex';
    } else {
        box.innerHTML = '';
        if (rmBtn) rmBtn.style.display = 'none';
    }
}

async function handleBarberAvatarFile(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    try {
        window._barberAvatarDraft = await compressImageFile(file, 500, 0.8);
        renderBarberAvatarPreview();
    } catch {
        flash('error', 'Не удалось обработать изображение.');
    }
    input.value = '';
}

function removeBarberAvatar() {
    window._barberAvatarDraft = '';
    renderBarberAvatarPreview();
}

function renderBarberPhotosPreview() {
    const box = document.getElementById('bp_photos_preview');
    if (!box) return;
    box.innerHTML = (window._barberPhotosDraft || []).map((src, idx) => `
        <div class="photo-preview-item">
            <img src="${esc(src)}" alt="">
            <button type="button" class="photo-remove-btn" onclick="removeBarberPhoto(${idx})">✕</button>
        </div>
    `).join('');
}

async function handleBarberPhotoFiles(input) {
    const files = Array.from(input.files || []);
    for (const file of files) {
        try {
            const dataUrl = await compressImageFile(file, 900, 0.78);
            window._barberPhotosDraft.push(dataUrl);
        } catch {
            // skip invalid file
        }
    }
    renderBarberPhotosPreview();
    input.value = '';
}

function removeBarberPhoto(idx) {
    window._barberPhotosDraft.splice(idx, 1);
    renderBarberPhotosPreview();
}

async function saveBarberProfile(e) {
    e.preventDefault();
    const diplomas = document.getElementById('bp_dip').value.split('\n').map(s => s.trim()).filter(Boolean);
    await dbPatch(`users/barbers/${currentUser.id}`, {
        first_name: document.getElementById('bp_fn').value.trim(),
        last_name: document.getElementById('bp_ln').value.trim(),
        phone: document.getElementById('bp_phone').value.trim(),
        age: document.getElementById('bp_age').value.trim(),
        experience: document.getElementById('bp_exp').value.trim(),
        address: document.getElementById('bp_addr').value.trim(),
        lat: parseFloat(document.getElementById('bp_lat').value) || 0,
        lng: parseFloat(document.getElementById('bp_lng').value) || 0,
        avatar: window._barberAvatarDraft || '',
        photos: window._barberPhotosDraft || [],
        on_duty: document.getElementById('bp_duty').checked,
        is_busy: document.getElementById('bp_busy').checked,
        hide_diplomas: document.getElementById('bp_hidedip').checked,
        diplomas
    });
    flash('success', 'Профиль обновлён.');
}

function pickSavedClientForOrder(idxStr) {
    if (idxStr === '') return;
    const c = (window._barberClientsCache || [])[parseInt(idxStr, 10)];
    if (!c) return;
    document.getElementById('mo_name').value = c.name || '';
    document.getElementById('mo_phone').value = c.phone || '';
}

function onManualServiceSelect(idxStr) {
    if (idxStr === '') return;
    const s = (window._barberServicesCache || [])[parseInt(idxStr, 10)];
    if (!s) return;
    document.getElementById('mo_srv_name').value = s.name || '';
    document.getElementById('mo_srv_price').value = s.price || '';
}

async function addBarberClient(e) {
    e.preventDefault();
    const name = document.getElementById('bc_name').value.trim();
    const phone = document.getElementById('bc_phone').value.trim();
    if (!name) return;
    const clients = (await dbGet(`users/barbers/${currentUser.id}/clients`)) || [];
    clients.push({ name, phone });
    await dbSet(`users/barbers/${currentUser.id}/clients`, clients);
    renderBarberPanel();
}

async function delBarberClient(idx) {
    const clients = (await dbGet(`users/barbers/${currentUser.id}/clients`)) || [];
    clients.splice(idx, 1);
    await dbSet(`users/barbers/${currentUser.id}/clients`, clients);
    renderBarberPanel();
}

async function addManualOrder(e) {
    e.preventDefault();
    const clientName = document.getElementById('mo_name').value.trim();
    const clientPhone = document.getElementById('mo_phone').value.trim();
    const serviceName = document.getElementById('mo_srv_name').value.trim();
    const servicePrice = document.getElementById('mo_srv_price').value.trim();
    const timeSlot = document.getElementById('mo_time').value.trim();
    const completed = document.getElementById('mo_completed').checked;

    await dbPush('bookings', {
        barber_id: currentUser.id,
        client_id: 'walkin',
        client_name: clientName,
        client_phone: clientPhone,
        service_name: serviceName,
        service_price: servicePrice,
        time_slot: timeSlot,
        comment: '',
        source: 'manual',
        status: completed ? 'completed' : 'pending',
        date_key: getTodayKey(),
        created_at: new Date().toLocaleString('ru-RU'),
    });
    flash('success', 'Заказ добавлен.');
    renderBarberPanel();
}

async function toggleBookingStatus(bkId, nextStatus) {
    await dbPatch(`bookings/${bkId}`, { status: nextStatus, source: 'online' });
    renderBarberPanel();
}

async function deleteBooking(bkId) {
    await fetch(`${DB_URL}/bookings/${bkId}.json`, { method: 'DELETE' });
    renderBarberPanel();
}

async function addBarberService(e) {
    e.preventDefault();
    const services = (await dbGet(`users/barbers/${currentUser.id}/services`)) || [];
    services.push({ name: document.getElementById('srv_name').value.trim(), price: document.getElementById('srv_price').value.trim() });
    await dbSet(`users/barbers/${currentUser.id}/services`, services);
    renderBarberPanel();
}

async function delBarberService(idx) {
    const services = (await dbGet(`users/barbers/${currentUser.id}/services`)) || [];
    services.splice(idx, 1);
    await dbSet(`users/barbers/${currentUser.id}/services`, services);
    renderBarberPanel();
}

async function addBarberSlot(e) {
    e.preventDefault();
    const val = document.getElementById('slot_val').value.trim();
    const slots = (await dbGet(`users/barbers/${currentUser.id}/time_slots`)) || [];
    if (!slots.includes(val)) slots.push(val);
    await dbSet(`users/barbers/${currentUser.id}/time_slots`, slots);
    renderBarberPanel();
}

async function delBarberSlot(idx) {
    const slots = (await dbGet(`users/barbers/${currentUser.id}/time_slots`)) || [];
    slots.splice(idx, 1);
    await dbSet(`users/barbers/${currentUser.id}/time_slots`, slots);
    renderBarberPanel();
}

// --- PAGE: ESTABLISHMENT ---
async function renderEstablishmentPublic(estId) {
    const [est, allBarbers] = await Promise.all([dbGet(`users/establishments/${estId}`), dbGet('users/barbers')]);
    if (!est) return flash('error', 'Заведение не найдено.');

    const photosHtml = (est.photos || []).length
        ? `<div class="card"><h2>Фотографии</h2><div class="photo-grid">${est.photos.map(u => `<img src="${esc(u)}" alt="">`).join('')}</div></div>` : '';

    const barberCards = (est.barbers || []).map(bid => {
        const b = (allBarbers || {})[bid];
        if (!b) return '';
        return `
        <div class="card" style="margin:0;">
            <h3>${esc(((b.first_name || '') + ' ' + (b.last_name || '')).trim() || b.username)}</h3>
            <div style="margin:8px 0;">
                ${b.on_duty ? `<span class="badge badge-success">${esc(t('onDuty'))}</span>` : `<span class="badge badge-danger">${esc(t('offDuty'))}</span>`}
                ${b.is_busy ? `<span class="badge badge-warning">${esc(t('busy'))}</span>` : `<span class="badge badge-success">${esc(t('free'))}</span>`}
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;">
                <a href="#barber/${encodeURIComponent(bid)}" class="btn btn-sm">${esc(t('openProfileBtn'))}</a>
                ${b.phone ? `<a href="tel:${esc(cleanPhoneHref(b.phone))}" class="btn btn-sm btn-call">${esc(t('callBarberBtn'))}</a>` : ''}
            </div>
        </div>`;
    }).join('');

    const mapBtn = (est.lat && est.lng)
        ? `<button type="button" class="btn btn-sm btn-outline" style="margin-top:10px;" onclick="openLocationMapModal(null, ${Number(est.lat)}, ${Number(est.lng)}, '${esc(est.address || '')}')">${esc(t('showOnMapBtn'))}</button>`
        : '';

    document.getElementById('app').innerHTML = `
        <div class="card">
            <h1>${esc(est.name || est.username)}</h1>
            <p class="muted">📍 ${esc(est.address || t('locationNotSet'))}</p>
            ${est.description ? `<p style="margin-top:10px;">${esc(est.description)}</p>` : ''}
            ${mapBtn}
        </div>
        ${photosHtml}
        <div class="card"><h2>${esc(t('estBarbersTitle'))}</h2>${barberCards ? `<div class="grid">${barberCards}</div>` : `<p class="muted">${esc(t('noBarbersFound'))}</p>`}</div>
    `;
}

window._estPhotosDraft = [];

function renderOwnerBarberStatsHtml(barberIds, allBarbers, allBookings) {
    let sumTodayClients = 0;
    let sumTodayEarnings = 0;
    let sumTotalEarnings = 0;
    const rows = barberIds.map(bid => {
        const b = (allBarbers || {})[bid];
        if (!b) return '';
        const st = computeBarberStats(bid, allBookings);
        sumTodayClients += st.todayClients;
        sumTodayEarnings += st.todayEarnings;
        sumTotalEarnings += st.totalEarnings;
        const name = ((b.first_name || '') + ' ' + (b.last_name || '')).trim() || b.username;
        return `
        <div class="service-row" style="flex-wrap:wrap;">
            <div>
                <strong>${esc(name)}</strong> <span class="muted">@${esc(b.username || bid)}</span>
                ${b.phone ? `<div class="muted" style="font-size:0.84rem;">📞 ${esc(b.phone)}</div>` : ''}
            </div>
            <div style="display:flex; gap:14px; flex-wrap:wrap; align-items:center;">
                <span>${esc(t('todayClientsLabel'))}: <strong>${st.todayClients}</strong></span>
                <span>${esc(t('todayEarningsLabel'))}: <strong style="color:var(--accent);">${esc(formatMoney(st.todayEarnings))}</strong></span>
                <span class="muted">${esc(t('totalEarningsLabel'))}: <strong>${esc(formatMoney(st.totalEarnings))}</strong></span>
            </div>
        </div>`;
    }).join('');

    return `
        <div class="stats-row">
            <div class="stat-box">
                <div class="muted">${esc(t('totalTodayAll'))} (${esc(t('todayClientsLabel'))})</div>
                <div class="stat-val">${sumTodayClients}</div>
            </div>
            <div class="stat-box">
                <div class="muted">${esc(t('totalTodayAll'))} (${esc(t('todayEarningsLabel'))})</div>
                <div class="stat-val">${esc(formatMoney(sumTodayEarnings))}</div>
            </div>
            <div class="stat-box">
                <div class="muted">${esc(t('totalEarningsLabel'))}</div>
                <div class="stat-val">${esc(formatMoney(sumTotalEarnings))}</div>
            </div>
        </div>
        ${rows || `<p class="muted">${esc(t('noBarbersFound'))}</p>`}
    `;
}

async function renderEstablishmentPanel() {
    if (!currentUser || currentUser.role !== 'establishment') return navigate('home');
    const [est, allBarbers, allBookings] = await Promise.all([
        dbGet(`users/establishments/${currentUser.id}`),
        dbGet('users/barbers'),
        dbGet('bookings')
    ]);
    const e = est || {};
    const estBarbers = e.barbers || [];
    window._estPhotosDraft = Array.isArray(e.photos) ? [...e.photos] : [];
    const estPublicUrl = getPublicPageUrl(`est/${encodeURIComponent(currentUser.id)}`);
    const estTitle = e.name || e.username || currentUser.id;

    document.getElementById('app').innerHTML = `
        <h1>${esc(t('estCabinet'))}</h1>
        ${renderQrSectionHtml('estQrBox', estPublicUrl, estTitle, `qr-shop-${currentUser.id}`)}
        <div class="card">
            <h2>${esc(t('ownerEarningsTitle'))}</h2>
            ${renderOwnerBarberStatsHtml(estBarbers, allBarbers, allBookings)}
        </div>
        <div class="grid-2">
            <div class="card">
                <h2>${esc(t('estDataTitle'))}</h2>
                <form onsubmit="saveEstPanel(event)">
                    <div class="form-group"><label>${esc(t('estNameLabel'))}</label><input type="text" id="ep_name" value="${esc(e.name || '')}" required></div>
                    ${renderLocationPickerWidget('ep', e.address, e.lat, e.lng)}
                    <div class="form-group"><label>${esc(t('estDescLabel'))}</label><textarea id="ep_desc" rows="2">${esc(e.description || '')}</textarea></div>
                    <div class="form-group"><label>${esc(t('estMaxLabel'))}</label><input type="number" id="ep_max" min="1" value="${esc(e.max_barbers || 5)}"></div>
                    <div class="form-group">
                        <label>${esc(t('estPhotosLabel'))}</label>
                        <div class="photo-upload-box">
                            <input type="file" id="ep_photo_files" accept="image/*" multiple onchange="handleEstPhotoFiles(this)" hidden>
                            <label for="ep_photo_files" class="btn btn-sm photo-upload-label">${esc(t('choosePhotosBtn'))}</label>
                            <div id="ep_photos_preview" class="photo-grid"></div>
                        </div>
                    </div>
                    <button type="submit" class="btn btn-block">${esc(t('saveBtn'))}</button>
                </form>
            </div>
            <div class="card">
                <h2>${esc(t('estBarbersTitle'))} (${estBarbers.length} / ${esc(e.max_barbers || 5)})</h2>
                <form onsubmit="addEstBarber(event)" style="display:flex; gap:8px; margin-bottom:16px;">
                    <select id="ep_bid" required>
                        <option value="">-- --</option>
                        ${Object.entries(allBarbers || {}).map(([bid, b]) => `<option value="${esc(bid)}">${esc(((b.first_name || '') + ' ' + (b.last_name || '')).trim() || b.username)} (@${esc(b.username)})</option>`).join('')}
                    </select>
                    <button type="submit" class="btn btn-sm">${esc(t('addBtn'))}</button>
                </form>
                ${estBarbers.map(bid => {
                    const b = (allBarbers || {})[bid];
                    return b ? `<div class="service-row"><span>${esc(((b.first_name || '') + ' ' + (b.last_name || '')).trim() || b.username)}</span><button class="btn btn-sm btn-danger" onclick="remEstBarber('${esc(bid)}')">${esc(t('delBtn'))}</button></div>` : '';
                }).join('')}
            </div>
        </div>
    `;
    renderEstPhotosPreview();
    initQrCode('estQrBox', estPublicUrl);
}

function renderEstPhotosPreview() {
    const box = document.getElementById('ep_photos_preview');
    if (!box) return;
    box.innerHTML = (window._estPhotosDraft || []).map((src, idx) => `
        <div class="photo-preview-item">
            <img src="${esc(src)}" alt="">
            <button type="button" class="photo-remove-btn" onclick="removeEstPhoto(${idx})">✕</button>
        </div>
    `).join('');
}

async function handleEstPhotoFiles(input) {
    const files = Array.from(input.files || []);
    for (const file of files) {
        try {
            const dataUrl = await compressImageFile(file, 900, 0.78);
            window._estPhotosDraft.push(dataUrl);
        } catch {
            // skip invalid file
        }
    }
    renderEstPhotosPreview();
    input.value = '';
}

function removeEstPhoto(idx) {
    window._estPhotosDraft.splice(idx, 1);
    renderEstPhotosPreview();
    initQrCode('estQrBox', estPublicUrl);
}

async function saveEstPanel(e) {
    e.preventDefault();
    await dbPatch(`users/establishments/${currentUser.id}`, {
        name: document.getElementById('ep_name').value.trim(),
        address: document.getElementById('ep_addr').value.trim(),
        lat: parseFloat(document.getElementById('ep_lat').value) || 0,
        lng: parseFloat(document.getElementById('ep_lng').value) || 0,
        description: document.getElementById('ep_desc').value.trim(),
        max_barbers: Math.max(1, parseInt(document.getElementById('ep_max').value, 10) || 5),
        photos: window._estPhotosDraft || []
    });
    flash('success', 'Данные заведения обновлены.');
}

async function addEstBarber(e) {
    e.preventDefault();
    const est = (await dbGet(`users/establishments/${currentUser.id}`)) || {};
    const list = est.barbers || [];
    const max = est.max_barbers || 5;
    const bid = document.getElementById('ep_bid').value;
    if (list.length >= max) return flash('error', `Достигнут лимит барберов (${max}).`);
    if (bid && !list.includes(bid)) {
        list.push(bid);
        await dbSet(`users/establishments/${currentUser.id}/barbers`, list);
    }
    renderEstablishmentPanel();
}

async function remEstBarber(bid) {
    const list = ((await dbGet(`users/establishments/${currentUser.id}/barbers`)) || []).filter(id => id !== bid);
    await dbSet(`users/establishments/${currentUser.id}/barbers`, list);
    renderEstablishmentPanel();
}

// --- PAGE: ADMIN ---
async function renderAdminPanel() {
    if (!currentUser || currentUser.role !== 'admin') return navigate('home');
    const [admins, barbers, ests, allBookings] = await Promise.all([
        dbGet('users/admins'),
        dbGet('users/barbers'),
        dbGet('users/establishments'),
        dbGet('bookings')
    ]);
    const allBarberIds = Object.keys(barbers || {});

    document.getElementById('app').innerHTML = `
        <h1>${esc(t('adminCabinet'))}</h1>
        <div class="card">
            <h2>${esc(t('ownerEarningsTitle'))}</h2>
            ${renderOwnerBarberStatsHtml(allBarberIds, barbers, allBookings)}
        </div>
        <div class="grid-2">
            <div class="card">
                <h2>${esc(t('designThemesTitle'))}</h2>
                <form onsubmit="saveAdminTheme(event)">
                    <div class="form-group">
                        <label>${esc(t('themeLabel'))}</label>
                        <select id="adm_theme">
                            ${Object.entries(THEMES).map(([k, v]) => `<option value="${k}" ${siteSettings.theme === k ? 'selected' : ''}>${v}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group"><label>${esc(t('siteTitleLabel'))}</label><input type="text" id="adm_title" value="${esc(siteSettings.site_title || 'BARBER PRO')}"></div>
                    <div class="form-group"><label>${esc(t('bannerLabel'))}</label><input type="text" id="adm_banner" value="${esc(siteSettings.banner_text || '')}"></div>
                    <button type="submit" class="btn btn-block">${esc(t('applyDesignBtn'))}</button>
                </form>
            </div>
            <div class="card">
                <h2>${esc(t('createUsersTitle'))}</h2>
                <form onsubmit="createAdminUser(event)">
                    <div class="form-group">
                        <label>${esc(t('roleLabel'))}</label>
                        <select id="adm_role">
                            <option value="barber">${esc(t('tabBarber'))}</option>
                            <option value="establishment">${esc(t('tabEst'))}</option>
                            <option value="admin">${esc(t('tabAdmin'))}</option>
                        </select>
                    </div>
                    <div class="form-group"><label>${esc(t('yourNameLabel'))}</label><input type="text" id="adm_name"></div>
                    <div class="form-group"><label>${esc(t('loginLabel'))}</label><input type="text" id="adm_u" required></div>
                    <div class="form-group"><label>${esc(t('passwordLabel'))}</label><input type="password" id="adm_p" required></div>
                    <button type="submit" class="btn btn-block">${esc(t('createAccountBtn'))}</button>
                </form>
            </div>
        </div>
        <div class="card">
            <h2>${esc(t('statsTitle'))}</h2>
            <p>${esc(t('tabAdmin'))}: <strong>${Object.keys(admins || {}).length}</strong> | ${esc(t('tabBarber'))}: <strong>${Object.keys(barbers || {}).length}</strong> | ${esc(t('tabEst'))}: <strong>${Object.keys(ests || {}).length}</strong></p>
        </div>
    `;
}

async function saveAdminTheme(e) {
    e.preventDefault();
    siteSettings = {
        theme: document.getElementById('adm_theme').value,
        site_title: document.getElementById('adm_title').value.trim() || 'BARBER PRO',
        banner_text: document.getElementById('adm_banner').value.trim()
    };
    await dbSet('settings', siteSettings);
    applySettings();
    flash('success', 'Дизайн обновлён!');
}

async function createAdminUser(e) {
    e.preventDefault();
    const role = document.getElementById('adm_role').value;
    const name = document.getElementById('adm_name').value.trim();
    const username = document.getElementById('adm_u').value.trim();
    const password = document.getElementById('adm_p').value;
    const key = username.toLowerCase().replace(/[^a-z0-9_-]/g, '_');
    const paths = { admin: 'users/admins', barber: 'users/barbers', establishment: 'users/establishments' };

    if (await dbGet(`${paths[role]}/${key}`)) return flash('error', 'Логин уже занят.');
    const data = { id: key, username, password_plain: password, role };
    if (role === 'barber') { data.first_name = name || username; data.on_duty = true; data.is_busy = false; }
    else { data.name = name || username; }

    await dbSet(`${paths[role]}/${key}`, data);
    flash('success', `Аккаунт (${role}) «${username}» создан!`);
    renderAdminPanel();
}

initApp();
