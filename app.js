const DB_URL = 'https://b4rbersh0p-default-rtdb.firebaseio.com';
const REVIEW_WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours after haircut finishes
const MIN_WORKPLACE_PHOTOS = 3;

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
        myProfileNav: 'Моя страница',
        adminPanelNav: 'Админ-панель',
        footerTagline: 'Онлайн-запись к барберам',
        heroBadge: 'Стиль • Скорость • Комфорт',
        heroTitle: 'Лучшие барберы рядом с вами',
        heroSub: 'Выбирайте мастера по рейтингу, цене, фото работ и локации на карте.',
        welcomeTitle: 'Добро пожаловать',
        welcomeSub: 'Выберите способ входа:',
        tabBarber: 'Барбер',
        tabAdmin: 'Админ',
        clientEntryBtn: '✂️ Войти как клиент',
        barberEntryBtn: '💈 Войти как барбер',
        adminEntryBtn: '🔐 Войти как админ',
        loginLabel: 'Логин',
        passwordLabel: 'Пароль',
        signInBtn: 'Войти',
        yourNameLabel: 'Ваше имя',
        phoneLabel: 'Телефон',
        barberLoginTitle: 'Вход для барбера',
        adminLoginTitle: 'Вход для администратора',
        clientDashboard: 'Личный кабинет клиента',
        nearbyTitle: 'Найти барбера поблизости',
        nearbySub: 'Включите GPS или выберите точку на карте — покажем 5 ближайших барберов.',
        enableGpsBtn: '📍 Включить GPS',
        openMapBtn: '🗺️ Открыть карту',
        topBarbersTitle: '🏆 Топ барберов',
        sortByRating: '⭐ По средней оценке',
        sortByPrice: '💰 По цене',
        noRatingsYet: 'Нет оценок',
        priceFrom: 'от',
        priceNotSet: 'Цена не указана',
        searchTitle: 'Поиск барберов',
        searchPlaceholder: 'Введите имя или ник барбера...',
        noBarbersFound: 'Барберы не найдены.',
        openProfileBtn: 'Открыть профиль',
        bookBtn: 'Записаться',
        locationNotSet: 'Локация не выбрана',
        onDuty: 'На работе',
        offDuty: 'Не на работе',
        busy: 'Занят',
        free: 'Свободен',
        ageLabel: 'Возраст',
        expLabel: 'Стаж',
        locationLabel: 'Локация места работы',
        workplaceNameLabel: 'Название места работы (необязательно)',
        notSpecified: 'Не указано',
        diplomasTitle: 'Дипломы и сертификаты',
        servicesTitle: 'Услуги и цены',
        noServicesYet: 'Барбер пока не добавил услуги.',
        showOnMapBtn: '🗺️ Показать на карте',
        bookingTitle: 'Запись к барберу',
        dateLabel: 'Дата стрижки',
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
        workPhotosLabel: 'Фото места работы / заведения (минимум 3 фото)',
        workPhotosHint: 'Обязательно загрузите минимум 3 фото заведения/рабочего места, в котором вы работаете.',
        minPhotosError: 'Добавьте минимум 3 фото заведения / места работы перед сохранением.',
        saveProfileBtn: 'Сохранить профиль',
        addBtn: 'Добавить',
        delBtn: 'Удалить',
        bookingsTitle: 'Записи клиентов',
        noBookings: 'Пока нет записей.',
        newBookingBadge: 'Новая запись',
        adminCabinet: 'Панель администратора',
        designThemesTitle: 'Дизайн и праздничные темы',
        themeLabel: 'Тема оформления',
        siteTitleLabel: 'Название сайта',
        bannerLabel: 'Праздничный баннер',
        applyDesignBtn: 'Применить дизайн',
        createUsersTitle: 'Регистрация барберов и админов',
        roleLabel: 'Роль',
        createAccountBtn: 'Создать аккаунт',
        statsTitle: 'Статистика',
        barberPhoneLabel: 'Номер телефона барбера',
        callBarberBtn: '📞 Позвонить',
        todayStatsTitle: 'Прибыль и клиенты',
        todayClientsLabel: 'Клиентов сегодня',
        todayEarningsLabel: 'Прибыль за сегодня',
        monthClientsLabel: 'Клиентов за месяц',
        monthEarningsLabel: 'Прибыль за месяц',
        totalEarningsLabel: 'Общая прибыль',
        myClientsTitle: 'Мои клиенты (база барбера)',
        addClientBtn: 'Добавить клиента',
        noClientsYet: 'Вы пока не добавили клиентов.',
        manualOrderTitle: 'Добавить заказ вручную (без записи)',
        selectSavedClient: 'Выбрать из моих клиентов (необязательно)',
        serviceNameLabel: 'Услуга',
        servicePriceLabel: 'Цена',
        serviceDurationLabel: 'Длительность (напр. 30 мин)',
        timeOptionalLabel: 'Время',
        markCompletedLabel: 'Стрижка завершена и оплачена',
        addOrderBtn: 'Добавить заказ',
        markDoneBtn: '✓ Завершить стрижку',
        completedBadge: 'Завершена',
        pendingBadge: 'Ожидает',
        manualBadge: 'Вручную',
        onlineBadge: 'Онлайн',
        ownerEarningsTitle: 'Барберы, рейтинг и прибыль',
        totalTodayAll: 'Итого сегодня',
        totalMonthAll: 'Итого за месяц',
        qrShareTitle: 'QR-код и ссылки барбера',
        qrShareSub: 'Покажите QR-код клиенту или скопируйте нужную ссылку.',
        downloadQrBtn: '📥 Скачать QR-код',
        copyLinkBtn: '📋 Скопировать ссылку',
        shareBtn: '📤 Поделиться',
        linkCopiedMsg: 'Ссылка скопирована!',
        createdLinksTitle: '✅ Барбер создан — сохраните 2 ссылки!',
        clientLinkLabel: '1. Ссылка для клиентов (страница барбера и запись)',
        barberEditLinkLabel: '2. Ссылка для барбера (настройка аккаунта, заказы, прибыль)',
        openBtn: 'Открыть',
        reviewsTab: 'Отзывы',
        reviewsTitle: 'Отзывы клиентов',
        leaveReviewTitle: 'Оставить отзыв о стрижке',
        reviewEligibleBanner: 'Ваша стрижка только что завершилась! Поделитесь впечатлением и поставьте оценку.',
        reviewIneligibleNote: 'Оставить отзыв можно только сразу после завершения стрижки у этого барбера.',
        reviewCommentPlaceholder: 'Расскажите, как прошла стрижка...',
        reviewSubmitBtn: 'Отправить отзыв',
        noReviewsYet: 'Отзывов пока нет.',
        reviewSentMsg: 'Спасибо! Ваш отзыв опубликован.',
        footerDefaultRegText: 'Для регистрации барберов и сотрудничества пишите нам в соцсетях.',
        footerBarberLoginBtn: '💈 Войти как барбер',
        footerAdminLoginBtn: '🔐 Войти как админ',
        footerSocialsTitle: 'Мы в соцсетях',
        footerAccessTitle: 'Вход в кабинет',
        barberModalHint: 'Введите логин и пароль барбера для входа в личную страницу настройки.',
        adminModalHint: 'Введите логин и пароль администратора.',
        footerSettingsTitle: 'Футер, соцсети и контакты',
        footerHeadingLabel: 'Заголовок футера',
        footerRegTextLabel: 'Описание / текст для регистрации в футере',
        footerShowBarberBtnLabel: 'Показывать кнопку «Войти как барбер» в футере',
        footerShowAdminBtnLabel: 'Показывать кнопку «Войти как админ» в футере',
        footerAddressLabel: 'Адрес в футере',
        footerSavedMsg: 'Настройки футера сохранены!',
        timeLabel: 'Время стрижки',
        presetSlotsLabel: 'Или выберите свободное время барбера:',
        bookNowBtn: 'Записаться',
        bookedForLabel: 'Записан на',
        stageAll: 'Все',
        stageWaiting: '⏳ Ждёт своё время',
        stageInProgress: '✂️ В процессе',
        stageCompleted: '✅ Завершено',
        busyTimesTitle: 'Занятое время на выбранную дату:',
        timeConflictMsg: 'На это время уже есть незавершённый заказ или запись другого клиента. Выберите другое время.',
        booked15MinMsg: 'Вы записаны на сеанс, он через 15 минут!',
        addOrderStatusLabel: 'Начальный статус заказа',
    },
    uz: {
        loginBtn: 'Kirish',
        logoutBtn: 'Chiqish',
        searchBarbersNav: 'Barber qidirish',
        barberPanelNav: 'Barber kabineti',
        myProfileNav: 'Mening sahifam',
        adminPanelNav: 'Admin paneli',
        footerTagline: 'Barberlarga onlayn yozilish',
        heroBadge: 'Uslub • Tezlik • Qulaylik',
        heroTitle: 'Eng yaxshi barberlar yoningizda',
        heroSub: 'Reyting, narx, ish rasmlari va xaritadagi joylashuv bo‘yicha usta tanlang.',
        welcomeTitle: 'Xush kelibsiz',
        welcomeSub: 'Kirish usulini tanlang:',
        tabBarber: 'Barber',
        tabAdmin: 'Admin',
        clientEntryBtn: '✂️ Mijoz sifatida kirish',
        barberEntryBtn: '💈 Barber sifatida kirish',
        adminEntryBtn: '🔐 Admin sifatida kirish',
        loginLabel: 'Login',
        passwordLabel: 'Parol',
        signInBtn: 'Kirish',
        yourNameLabel: 'Ismingiz',
        phoneLabel: 'Telefon',
        barberLoginTitle: 'Barber uchun kirish',
        adminLoginTitle: 'Administrator uchun kirish',
        clientDashboard: 'Mijoz kabineti',
        nearbyTitle: 'Yaqin atrofdagi barberni topish',
        nearbySub: 'GPS ni yoqing yoki xaritadan nuqta tanlang — eng yaqin 5 ta barberni ko‘rsatamiz.',
        enableGpsBtn: '📍 GPS ni yoqish',
        openMapBtn: '🗺️ Xaritani ochish',
        topBarbersTitle: '🏆 Top barberlar',
        sortByRating: '⭐ O‘rtacha baho bo‘yicha',
        sortByPrice: '💰 Narx bo‘yicha',
        noRatingsYet: 'Baholar yo‘q',
        priceFrom: 'dan',
        priceNotSet: 'Narx ko‘rsatilmagan',
        searchTitle: 'Barberlarni qidirish',
        searchPlaceholder: 'Barber ismi yoki nikini kiriting...',
        noBarbersFound: 'Barberlar topilmadi.',
        openProfileBtn: 'Profilni ochish',
        bookBtn: 'Yozilish',
        locationNotSet: 'Joylashuv tanlanmagan',
        onDuty: 'Ishda',
        offDuty: 'Ishda emas',
        busy: 'Band',
        free: 'Bo‘sh',
        ageLabel: 'Yosh',
        expLabel: 'Tajriba',
        locationLabel: 'Ish joyi joylashuvi',
        workplaceNameLabel: 'Ish joyi nomi (ixtiyoriy)',
        notSpecified: 'Ko‘rsatilmagan',
        diplomasTitle: 'Diplom va sertifikatlar',
        servicesTitle: 'Xizmatlar va narxlar',
        noServicesYet: 'Barber hali xizmat qo‘shmagan.',
        showOnMapBtn: '🗺️ Xaritada ko‘rish',
        bookingTitle: 'Barberga yozilish',
        dateLabel: 'Sartarosh sanasi',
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
        workPhotosLabel: 'Ish joyi rasmlari (kamida 3 ta rasm)',
        workPhotosHint: 'O‘zingiz ishlayotgan joyning kamida 3 ta rasmini yuklang.',
        minPhotosError: 'Saqlashdan oldin ish joyining kamida 3 ta rasmini qo‘shing.',
        saveProfileBtn: 'Profilni saqlash',
        addBtn: 'Qo‘shish',
        delBtn: 'O‘chirish',
        bookingsTitle: 'Mijozlar yozuvlari',
        noBookings: 'Hozircha yozuvlar yo‘q.',
        newBookingBadge: 'Yangi yozuv',
        adminCabinet: 'Administrator paneli',
        designThemesTitle: 'Dizayn va bayram mavzulari',
        themeLabel: 'Mavzu',
        siteTitleLabel: 'Sayt nomi',
        bannerLabel: 'Bayram banneri',
        applyDesignBtn: 'Dizaynni qo‘llash',
        createUsersTitle: 'Barber va admin yaratish',
        roleLabel: 'Rol',
        createAccountBtn: 'Akkaunt yaratish',
        statsTitle: 'Statistika',
        barberPhoneLabel: 'Barber telefon raqami',
        callBarberBtn: '📞 Qo‘ng‘iroq qilish',
        todayStatsTitle: 'Daromad va mijozlar',
        todayClientsLabel: 'Bugungi mijozlar',
        todayEarningsLabel: 'Bugungi daromad',
        monthClientsLabel: 'Oylik mijozlar',
        monthEarningsLabel: 'Oylik daromad',
        totalEarningsLabel: 'Umumiy daromad',
        myClientsTitle: 'Mening mijozlarim',
        addClientBtn: 'Mijoz qo‘shish',
        noClientsYet: 'Hozircha mijozlar qo‘shilmagan.',
        manualOrderTitle: 'Qo‘lda buyurtma qo‘shish',
        selectSavedClient: 'Mijozlarimdan tanlash (ixtiyoriy)',
        serviceNameLabel: 'Xizmat',
        servicePriceLabel: 'Narxi',
        serviceDurationLabel: 'Davomiyligi (mas. 30 daq)',
        timeOptionalLabel: 'Vaqt',
        markCompletedLabel: 'Soch olish tugadi va to‘landi',
        addOrderBtn: 'Buyurtma qo‘shish',
        markDoneBtn: '✓ Tugatish',
        completedBadge: 'Tugagan',
        pendingBadge: 'Kutilmoqda',
        manualBadge: 'Qo‘lda',
        onlineBadge: 'Onlayn',
        ownerEarningsTitle: 'Barberlar, reyting va daromad',
        totalTodayAll: 'Bugungi jami',
        totalMonthAll: 'Oylik jami',
        qrShareTitle: 'QR-kod va havolalar',
        qrShareSub: 'QR-kodni mijozlarga ko‘rsating yoki kerakli havolani nusxalang.',
        downloadQrBtn: '📥 QR-kodni yuklab olish',
        copyLinkBtn: '📋 Havolani nusxalash',
        shareBtn: '📤 Ulashish',
        linkCopiedMsg: 'Havola nusxalandi!',
        createdLinksTitle: '✅ Barber yaratildi — 2 ta havolani saqlang!',
        clientLinkLabel: '1. Mijozlar uchun havola (barber sahifasi va yozilish)',
        barberEditLinkLabel: '2. Barber uchun havola (sozlash, buyurtmalar, daromad)',
        openBtn: 'Ochish',
        reviewsTab: 'Sharhlar',
        reviewsTitle: 'Mijozlar sharhlari',
        leaveReviewTitle: 'Sharh qoldirish',
        reviewEligibleBanner: 'Soch olishingiz hozirgina tugadi! Baho va sharh qoldiring.',
        reviewIneligibleNote: 'Sharhni faqat ushbu barberda xizmat tugagandan so‘ng darhol qoldirish mumkin.',
        reviewCommentPlaceholder: 'Xizmat qanday o‘tdi...',
        reviewSubmitBtn: 'Sharhni yuborish',
        noReviewsYet: 'Hozircha sharhlar yo‘q.',
        reviewSentMsg: 'Rahmat! Sharhingiz joylandi.',
        footerDefaultRegText: 'Ro‘yxatdan o‘tish va hamkorlik uchun ijtimoiy tarmoqlarda yozing.',
        footerBarberLoginBtn: '💈 Barber sifatida kirish',
        footerAdminLoginBtn: '🔐 Admin sifatida kirish',
        footerSocialsTitle: 'Ijtimoiy tarmoqlar',
        footerAccessTitle: 'Kabinetga kirish',
        barberModalHint: 'Sozlash sahifasiga kirish uchun barber login va parolini kiriting.',
        adminModalHint: 'Administrator login va parolini kiriting.',
        footerSettingsTitle: 'Futer, ijtimoiy tarmoqlar va kontaktlar',
        footerHeadingLabel: 'Futer sarlavhasi',
        footerRegTextLabel: 'Futerdagi ro‘yxatdan o‘tish matni',
        footerShowBarberBtnLabel: 'Futerda «Barber sifatida kirish» tugmasini ko‘rsatish',
        footerShowAdminBtnLabel: 'Futerda «Admin sifatida kirish» tugmasini ko‘rsatish',
        footerAddressLabel: 'Futerdagi manzil',
        footerSavedMsg: 'Futer sozlamalari saqlandi!',
        timeLabel: 'Sartarosh vaqti',
        presetSlotsLabel: 'Yoki barberning bo‘sh vaqtini tanlang:',
        bookNowBtn: 'Yozilish',
        bookedForLabel: 'Yozilgan vaqt',
        stageAll: 'Barchasi',
        stageWaiting: '⏳ Vaqtini kutmoqda',
        stageInProgress: '✂️ Jarayonda',
        stageCompleted: '✅ Yakunlangan',
        busyTimesTitle: 'Tanlangan sanadagi band vaqtlar:',
        timeConflictMsg: 'Bu vaqtda yakunlanmagan buyurtma yoki boshqa mijoz yozuvi bor. Boshqa vaqt tanlang.',
        booked15MinMsg: 'Siz seansga yozildingiz, u 15 daqiqadan keyin!',
        addOrderStatusLabel: 'Buyurtmaning boshlang‘ich holati',
    },
    en: {
        loginBtn: 'Sign In',
        logoutBtn: 'Log Out',
        searchBarbersNav: 'Find Barbers',
        barberPanelNav: 'Barber Panel',
        myProfileNav: 'My Page',
        adminPanelNav: 'Admin Panel',
        footerTagline: 'Online Barber Booking',
        heroBadge: 'Style • Speed • Comfort',
        heroTitle: 'Top Barbers Near You',
        heroSub: 'Choose a master by rating, price, work photos, and map location.',
        welcomeTitle: 'Welcome',
        welcomeSub: 'Choose how you want to sign in:',
        tabBarber: 'Barber',
        tabAdmin: 'Admin',
        clientEntryBtn: '✂️ Continue as Client',
        barberEntryBtn: '💈 Sign In as Barber',
        adminEntryBtn: '🔐 Sign In as Admin',
        loginLabel: 'Username',
        passwordLabel: 'Password',
        signInBtn: 'Sign In',
        yourNameLabel: 'Your Name',
        phoneLabel: 'Phone',
        barberLoginTitle: 'Barber Sign In',
        adminLoginTitle: 'Admin Sign In',
        clientDashboard: 'Client Dashboard',
        nearbyTitle: 'Find Nearest Barbers',
        nearbySub: 'Enable GPS or pick a point on the map to see the 5 closest barbers.',
        enableGpsBtn: '📍 Enable GPS',
        openMapBtn: '🗺️ Open Map',
        topBarbersTitle: '🏆 Top Barbers',
        sortByRating: '⭐ By Rating',
        sortByPrice: '💰 By Price',
        noRatingsYet: 'No ratings',
        priceFrom: 'from',
        priceNotSet: 'Price not set',
        searchTitle: 'Search Barbers',
        searchPlaceholder: 'Search by barber name or username...',
        noBarbersFound: 'No barbers found.',
        openProfileBtn: 'Open Profile',
        bookBtn: 'Book Now',
        locationNotSet: 'Location not selected',
        onDuty: 'On Duty',
        offDuty: 'Off Duty',
        busy: 'Busy',
        free: 'Available',
        ageLabel: 'Age',
        expLabel: 'Experience',
        locationLabel: 'Workplace Location',
        workplaceNameLabel: 'Workplace Name (optional)',
        notSpecified: 'Not specified',
        diplomasTitle: 'Diplomas & Certificates',
        servicesTitle: 'Services & Prices',
        noServicesYet: 'No services added yet.',
        showOnMapBtn: '🗺️ Show on Map',
        bookingTitle: 'Book Appointment',
        dateLabel: 'Appointment Date',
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
        workPhotosLabel: 'Workplace Photos (minimum 3 photos)',
        workPhotosHint: 'Please upload at least 3 photos of the place where you work.',
        minPhotosError: 'Please add at least 3 workplace photos before saving.',
        saveProfileBtn: 'Save Profile',
        addBtn: 'Add',
        delBtn: 'Delete',
        bookingsTitle: 'Client Bookings',
        noBookings: 'No bookings yet.',
        newBookingBadge: 'New booking',
        adminCabinet: 'Admin Panel',
        designThemesTitle: 'Design & Themes',
        themeLabel: 'Theme',
        siteTitleLabel: 'Site Title',
        bannerLabel: 'Banner Text',
        applyDesignBtn: 'Apply Design',
        createUsersTitle: 'Create Barber & Admin Accounts',
        roleLabel: 'Role',
        createAccountBtn: 'Create Account',
        statsTitle: 'Statistics',
        barberPhoneLabel: 'Barber Phone Number',
        callBarberBtn: '📞 Call',
        todayStatsTitle: 'Earnings & Clients',
        todayClientsLabel: 'Clients Today',
        todayEarningsLabel: 'Today’s Earnings',
        monthClientsLabel: 'Clients This Month',
        monthEarningsLabel: 'Monthly Earnings',
        totalEarningsLabel: 'Total Earnings',
        myClientsTitle: 'My Clients',
        addClientBtn: 'Add Client',
        noClientsYet: 'No saved clients yet.',
        manualOrderTitle: 'Add Walk-in / Manual Order',
        selectSavedClient: 'Pick from saved clients (optional)',
        serviceNameLabel: 'Service',
        servicePriceLabel: 'Price',
        serviceDurationLabel: 'Duration (e.g. 30 min)',
        timeOptionalLabel: 'Time',
        markCompletedLabel: 'Haircut finished & paid',
        addOrderBtn: 'Add Order',
        markDoneBtn: '✓ Finish Haircut',
        completedBadge: 'Completed',
        pendingBadge: 'Pending',
        manualBadge: 'Walk-in',
        onlineBadge: 'Online',
        ownerEarningsTitle: 'Barbers, Ratings & Earnings',
        totalTodayAll: 'Total Today',
        totalMonthAll: 'Total This Month',
        qrShareTitle: 'QR Code & Links',
        qrShareSub: 'Show this QR code to clients or copy the link you need.',
        downloadQrBtn: '📥 Download QR Code',
        copyLinkBtn: '📋 Copy Link',
        shareBtn: '📤 Share',
        linkCopiedMsg: 'Link copied!',
        createdLinksTitle: '✅ Barber Created — Save Both Links!',
        clientLinkLabel: '1. Client Link (public barber page & booking)',
        barberEditLinkLabel: '2. Barber Link (account setup, bookings & earnings)',
        openBtn: 'Open',
        reviewsTab: 'Reviews',
        reviewsTitle: 'Client Reviews',
        leaveReviewTitle: 'Leave a Review',
        reviewEligibleBanner: 'Your haircut just finished! Rate your barber and leave a review.',
        reviewIneligibleNote: 'You can only leave a review right after your haircut with this barber is completed.',
        reviewCommentPlaceholder: 'How was your haircut...',
        reviewSubmitBtn: 'Submit Review',
        noReviewsYet: 'No reviews yet.',
        reviewSentMsg: 'Thank you! Your review has been posted.',
        footerDefaultRegText: 'To register as a barber or partner with us, reach out on social media.',
        footerBarberLoginBtn: '💈 Sign in as Barber',
        footerAdminLoginBtn: '🔐 Sign in as Admin',
        footerSocialsTitle: 'Social Media',
        footerAccessTitle: 'Account Access',
        barberModalHint: 'Enter your barber login and password to open your account settings.',
        adminModalHint: 'Enter your administrator login and password.',
        footerSettingsTitle: 'Footer, Socials & Contacts',
        footerHeadingLabel: 'Footer Heading',
        footerRegTextLabel: 'Description / registration text in footer',
        footerShowBarberBtnLabel: 'Show "Sign in as Barber" button in footer',
        footerShowAdminBtnLabel: 'Show "Sign in as Admin" button in footer',
        footerAddressLabel: 'Address in footer',
        footerSavedMsg: 'Footer settings saved!',
        timeLabel: 'Appointment Time',
        presetSlotsLabel: 'Or pick one of the barber’s time slots:',
        bookNowBtn: 'Book Now',
        bookedForLabel: 'Scheduled for',
        stageAll: 'All',
        stageWaiting: '⏳ Waiting',
        stageInProgress: '✂️ In Progress',
        stageCompleted: '✅ Completed',
        busyTimesTitle: 'Occupied times on selected date:',
        timeConflictMsg: 'This time overlaps an active or booked order. Please choose another time.',
        booked15MinMsg: 'You are booked for a session, it starts in 15 minutes!',
        addOrderStatusLabel: 'Initial order status',
    }
};

let currentLang = localStorage.getItem('barber_lang') || 'ru';
let currentUser = JSON.parse(localStorage.getItem('barber_user') || 'null');
let siteSettings = { theme: 'default', site_title: 'BARBER PRO', banner_text: '' };
window._topBarbersSort = 'rating';
window._selectedReviewRating = 5;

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
    setText('bmDateLabel', t('dateLabel'));
    setText('bmTimeLabel', t('timeLabel'));
    setText('bmPresetLabel', t('presetSlotsLabel'));
    setText('bmCommentLabel', t('commentLabel'));
    setText('bmCancelBtn', t('cancelBtn'));
    setText('bookSubmitBtn', t('bookNowBtn'));
    setText('mapGpsBtn', t('enableGpsBtn'));
    setText('mapAddrLabel', t('mapAddrLabel'));
    setText('mapCancelBtn', t('cancelBtn'));
    setText('mapConfirmBtn', t('mapConfirmBtn'));
    setText('footerTagline', t('footerTagline'));
    setText('footerSocialsTitle', t('footerSocialsTitle'));
    setText('footerAccessTitle', t('footerAccessTitle'));
    setText('footerBarberLoginBtn', t('footerBarberLoginBtn'));
    setText('footerAdminLoginBtn', t('footerAdminLoginBtn'));
    setText('blmTitle', t('barberLoginTitle'));
    setText('blmHint', t('barberModalHint'));
    setText('blmLoginLabel', t('loginLabel'));
    setText('blmPassLabel', t('passwordLabel'));
    setText('blmCancelBtn', t('cancelBtn'));
    setText('blmSubmitBtn', t('signInBtn'));
    setText('almTitle', t('adminLoginTitle'));
    setText('almHint', t('adminModalHint'));
    setText('almLoginLabel', t('loginLabel'));
    setText('almPassLabel', t('passwordLabel'));
    setText('almCancelBtn', t('cancelBtn'));
    setText('almSubmitBtn', t('signInBtn'));
    renderFooter();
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

function escJs(str) {
    return esc(String(str ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, ' '));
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

function getMonthKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}`;
}

function isBookingToday(bk) {
    if (!bk) return false;
    if (bk.date_key) return bk.date_key === getTodayKey();
    const todayRu = new Date().toLocaleDateString('ru-RU');
    return String(bk.created_at || '').startsWith(todayRu);
}

function isBookingThisMonth(bk) {
    if (!bk) return false;
    const mk = getMonthKey();
    if (bk.date_key) return String(bk.date_key).startsWith(mk);
    const match = String(bk.created_at || '').match(/(\d{2})\.(\d{2})\.(\d{4})/);
    if (match) return `${match[3]}-${match[2]}` === mk;
    return false;
}

function getBookingTimePlusMinutes(mins = 15) {
    const d = new Date(Date.now() + mins * 60 * 1000);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return { dateKey: `${y}-${m}-${day}`, timeStr: `${hh}:${mm}`, ts: d.getTime() };
}

function formatDateRu(dateKey) {
    const m = String(dateKey || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? `${m[3]}.${m[2]}.${m[1]}` : String(dateKey || '');
}

function normalizeBookingStatus(status) {
    if (status === 'completed') return 'completed';
    if (status === 'in_progress') return 'in_progress';
    return 'waiting';
}

function getBookingStatusLabel(status) {
    const s = normalizeBookingStatus(status);
    if (s === 'completed') return t('stageCompleted');
    if (s === 'in_progress') return t('stageInProgress');
    return t('stageWaiting');
}

function getBookingStatusBadgeClass(status) {
    const s = normalizeBookingStatus(status);
    if (s === 'completed') return 'badge-success';
    if (s === 'in_progress') return 'badge-info';
    return 'badge-warning';
}

function isBookingCompleted(bk) {
    return !!bk && normalizeBookingStatus(bk.status) === 'completed';
}

function parseDurationMinutes(dur) {
    if (!dur) return 30;
    const str = String(dur).toLowerCase();
    const hMatch = str.match(/(\d+(?:[.,]\d+)?)\s*(?:ч|час|soat|h|hr)/);
    const mMatch = str.match(/(\d+)\s*(?:м|мин|daq|min|m)/);
    if (hMatch) {
        const hrs = parseFloat(hMatch[1].replace(',', '.')) || 0;
        const extraMin = mMatch ? parseInt(mMatch[1], 10) : 0;
        return Math.max(15, Math.round(hrs * 60 + extraMin));
    }
    const numMatch = str.match(/(\d+)/);
    return numMatch ? Math.max(15, parseInt(numMatch[1], 10)) : 30;
}

function timeToMinutes(tStr) {
    const m = String(tStr || '').trim().match(/^(\d{1,2}):(\d{2})/);
    if (!m) return null;
    const h = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    if (h < 0 || h > 23 || min < 0 || min > 59) return null;
    return h * 60 + min;
}

function getBarberDateBookings(bookingsObj, barberId, dateKey) {
    return Object.entries(bookingsObj || {})
        .map(([id, bk]) => (bk ? { ...bk, _id: id } : null))
        .filter(bk => bk && bk.barber_id === barberId && bk.date_key === dateKey && normalizeBookingStatus(bk.status) !== 'completed')
        .sort((a, b) => (timeToMinutes(a.time_slot) ?? 0) - (timeToMinutes(b.time_slot) ?? 0));
}

function findTimeConflict(bookingsObj, barberId, dateKey, timeStr, durationMin = 30, excludeId = null) {
    const reqStart = timeToMinutes(timeStr);
    if (reqStart === null || !dateKey) return null;
    const reqEnd = reqStart + Math.max(15, Number(durationMin) || 30);

    for (const [id, bk] of Object.entries(bookingsObj || {})) {
        if (!bk || id === excludeId) continue;
        if (bk.barber_id !== barberId) continue;
        if (bk.date_key !== dateKey) continue;
        const st = normalizeBookingStatus(bk.status);
        if (st === 'completed') continue;

        const bStart = timeToMinutes(bk.time_slot);
        if (bStart === null) continue;
        const bDur = Number(bk.duration_min) || parseDurationMinutes(bk.service_duration);
        const bEnd = bStart + Math.max(15, bDur);

        if (reqStart === bStart || (reqStart < bEnd && bStart < reqEnd)) {
            return { ...bk, _id: id };
        }
    }
    return null;
}

function getBarberDisplayName(b, fallbackId = '') {
    if (!b) return fallbackId;
    return ((b.first_name || '') + ' ' + (b.last_name || '')).trim() || b.username || fallbackId;
}

function getBarberMinPrice(b) {
    const prices = ((b && b.services) || [])
        .map(s => parsePriceNumber(s.price))
        .filter(p => p > 0);
    return prices.length ? Math.min(...prices) : Infinity;
}

function computeBarberStats(barberId, bookingsObj) {
    const list = Object.values(bookingsObj || {}).filter(bk => bk && bk.barber_id === barberId);
    let todayClients = 0;
    let todayEarnings = 0;
    let monthClients = 0;
    let monthEarnings = 0;
    let totalEarnings = 0;
    for (const bk of list) {
        if (!isBookingCompleted(bk)) continue;
        const price = parsePriceNumber(bk.service_price);
        totalEarnings += price;
        if (isBookingThisMonth(bk)) {
            monthClients += 1;
            monthEarnings += price;
        }
        if (isBookingToday(bk)) {
            todayClients += 1;
            todayEarnings += price;
        }
    }
    return { todayClients, todayEarnings, monthClients, monthEarnings, totalEarnings };
}

function computeBarberRating(barberId, reviewsObj) {
    const list = Object.values(reviewsObj || {}).filter(r => r && r.barber_id === barberId && Number(r.rating) >= 1 && Number(r.rating) <= 5);
    if (!list.length) return { avg: 0, count: 0 };
    const sum = list.reduce((acc, r) => acc + Number(r.rating), 0);
    return { avg: Math.round((sum / list.length) * 10) / 10, count: list.length };
}

function renderStarsText(rating) {
    const full = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
    return '★'.repeat(full) + '☆'.repeat(5 - full);
}

// --- Client Booking Tracking & Review Eligibility ---
function getOrCreateClientIdentity() {
    if (currentUser && currentUser.id) return currentUser;
    const guest = {
        id: 'anon_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
        username: 'Гость',
        name: 'Клиент',
        role: 'client',
        anonymous: true
    };
    saveUser(guest);
    return guest;
}

function getLocalMyBookingIds() {
    try {
        const arr = JSON.parse(localStorage.getItem('barber_my_bookings') || '[]');
        return Array.isArray(arr) ? arr : [];
    } catch {
        return [];
    }
}

function addLocalMyBookingId(id) {
    if (!id) return;
    const list = getLocalMyBookingIds();
    if (!list.includes(id)) {
        list.push(id);
        localStorage.setItem('barber_my_bookings', JSON.stringify(list));
    }
}

function isBookingReviewEligible(bk, barberId = null) {
    if (!bk || bk.source === 'manual') return false;
    if (barberId && bk.barber_id !== barberId) return false;
    if (bk.status !== 'completed' || bk.reviewed) return false;
    if (!bk.completed_at) return false;
    if (Date.now() - Number(bk.completed_at) > REVIEW_WINDOW_MS) return false;

    const myId = currentUser?.id;
    const myBookingIds = getLocalMyBookingIds();
    const isMine = (myId && bk.client_id === myId) || (bk._id && myBookingIds.includes(bk._id));
    return !!isMine;
}

function findEligibleReviewBookings(bookingsObj, barberId = null) {
    return Object.entries(bookingsObj || {})
        .map(([id, bk]) => (bk ? { ...bk, _id: id } : null))
        .filter(bk => isBookingReviewEligible(bk, barberId))
        .sort((a, b) => Number(b.completed_at || 0) - Number(a.completed_at || 0));
}

// --- QR Code & Share Helpers ---
function getPublicPageUrl(hashPath) {
    return `${window.location.origin}${window.location.pathname}#${hashPath}`;
}

function renderQrSectionHtml(boxId, url, editUrl, title, fileSlug) {
    return `
    <div class="card">
        <h2>🔗 ${esc(t('qrShareTitle'))}</h2>
        <p class="muted" style="margin-bottom:14px;">${esc(t('qrShareSub'))}</p>
        <div class="qr-card-wrap">
            <div class="qr-box" id="${esc(boxId)}"></div>
            <div style="flex:1; min-width:240px;">
                <div class="form-group">
                    <label>${esc(t('clientLinkLabel'))}</label>
                    <div class="link-row">
                        <input type="text" value="${esc(url)}" readonly onclick="this.select()">
                        <button type="button" class="btn btn-sm" onclick="copyPublicLink('${escJs(url)}')">${esc(t('copyLinkBtn'))}</button>
                        <a href="${esc(url)}" class="btn btn-sm btn-outline">${esc(t('openBtn'))}</a>
                    </div>
                </div>
                ${editUrl ? `
                <div class="form-group">
                    <label>${esc(t('barberEditLinkLabel'))}</label>
                    <div class="link-row">
                        <input type="text" value="${esc(editUrl)}" readonly onclick="this.select()">
                        <button type="button" class="btn btn-sm" onclick="copyPublicLink('${escJs(editUrl)}')">${esc(t('copyLinkBtn'))}</button>
                    </div>
                </div>` : ''}
                <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;">
                    <button type="button" class="btn btn-sm" onclick="downloadQrCode('${escJs(boxId)}', '${escJs(fileSlug)}')">${esc(t('downloadQrBtn'))}</button>
                    <button type="button" class="btn btn-sm btn-outline" onclick="sharePublicLink('${escJs(url)}', '${escJs(title)}')">${esc(t('shareBtn'))}</button>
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
            // cancelled or unsupported
        }
    }
    copyPublicLink(url);
}

let _flashTimer = null;
function flash(type, msg, durationMs = 5500) {
    const box = document.getElementById('flashBox');
    if (!box) return;
    box.innerHTML = `<div class="alert alert-${type === 'success' ? 'success' : 'error'}">${esc(msg)}</div>`;
    if (_flashTimer) clearTimeout(_flashTimer);
    _flashTimer = setTimeout(() => { box.innerHTML = ''; }, durationMs);
}

let _toastTimer = null;
function showToastBanner(msg, durationMs = 7000) {
    const el = document.getElementById('toastBanner');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (_toastTimer) clearTimeout(_toastTimer);
    _toastTimer = setTimeout(() => {
        el.classList.remove('show');
    }, durationMs);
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
    document.addEventListener('keydown', ev => {
        if (ev.key === 'Escape') {
            closeBarberLoginModal();
            closeAdminLoginModal();
            closeBookingModal();
        }
    });
}

function formatSocialUrl(kind, raw) {
    const val = String(raw || '').trim();
    if (!val) return '';
    if (/^https?:\/\//i.test(val)) return val;
    if (kind === 'phone') {
        const cleaned = cleanPhoneHref(val);
        return cleaned ? `tel:${cleaned}` : '';
    }
    if (kind === 'email') {
        return `mailto:${val}`;
    }
    if (kind === 'whatsapp') {
        const digits = val.replace(/[^\d]/g, '');
        return digits ? `https://wa.me/${digits}` : '';
    }
    const handle = val.replace(/^@+/, '').replace(/^\/+/, '');
    if (!handle) return '';
    if (kind === 'instagram') return `https://instagram.com/${handle}`;
    if (kind === 'telegram') return `https://t.me/${handle}`;
    if (kind === 'youtube') return `https://youtube.com/@${handle}`;
    if (kind === 'tiktok') return `https://tiktok.com/@${handle}`;
    return '';
}

function renderFooter() {
    const headingEl = document.getElementById('footerHeading');
    const regEl = document.getElementById('footerRegText');
    const contactsEl = document.getElementById('footerContacts');
    const socialsEl = document.getElementById('footerSocials');
    const barberBtn = document.getElementById('footerBarberLoginBtn');
    const adminBtn = document.getElementById('footerAdminLoginBtn');

    if (headingEl) {
        headingEl.textContent = String(siteSettings.footer_heading || '').trim() || siteSettings.site_title || 'BARBER PRO';
    }
    if (regEl) {
        const txt = String(siteSettings.footer_text || '').trim();
        regEl.textContent = txt || t('footerDefaultRegText');
    }
    if (contactsEl) {
        const cItems = [];
        const ph = String(siteSettings.footer_phone || '').trim();
        const email = String(siteSettings.footer_email || '').trim();
        const addr = String(siteSettings.footer_address || '').trim();
        if (ph) cItems.push(`<div>📞 <a href="${esc(formatSocialUrl('phone', ph))}">${esc(ph)}</a></div>`);
        if (email) cItems.push(`<div>✉️ <a href="${esc(formatSocialUrl('email', email))}">${esc(email)}</a></div>`);
        if (addr) cItems.push(`<div>📍 ${esc(addr)}</div>`);
        contactsEl.innerHTML = cItems.join('');
    }
    if (socialsEl) {
        const items = [];
        const ig = formatSocialUrl('instagram', siteSettings.footer_instagram);
        const tg = formatSocialUrl('telegram', siteSettings.footer_telegram);
        const wa = formatSocialUrl('whatsapp', siteSettings.footer_whatsapp);
        const yt = formatSocialUrl('youtube', siteSettings.footer_youtube);
        const tt = formatSocialUrl('tiktok', siteSettings.footer_tiktok);

        if (ig) items.push(`<a class="footer-social-link" href="${esc(ig)}" target="_blank" rel="noopener">📸 Instagram</a>`);
        if (tg) items.push(`<a class="footer-social-link" href="${esc(tg)}" target="_blank" rel="noopener">✈️ Telegram</a>`);
        if (wa) items.push(`<a class="footer-social-link" href="${esc(wa)}" target="_blank" rel="noopener">💬 WhatsApp</a>`);
        if (yt) items.push(`<a class="footer-social-link" href="${esc(yt)}" target="_blank" rel="noopener">▶️ YouTube</a>`);
        if (tt) items.push(`<a class="footer-social-link" href="${esc(tt)}" target="_blank" rel="noopener">🎵 TikTok</a>`);

        socialsEl.innerHTML = items.length
            ? items.join('')
            : `<span class="muted" style="font-size:0.84rem;">—</span>`;
    }
    if (barberBtn) {
        barberBtn.style.display = siteSettings.footer_show_barber_btn !== false ? 'inline-flex' : 'none';
        barberBtn.textContent = t('footerBarberLoginBtn');
    }
    if (adminBtn) {
        adminBtn.style.display = siteSettings.footer_show_admin_btn !== false ? 'inline-flex' : 'none';
        adminBtn.textContent = t('footerAdminLoginBtn');
    }
}

function openBarberLoginModal() {
    const modal = document.getElementById('barberLoginModal');
    if (!modal) return;
    const u = document.getElementById('modal_barber_u');
    const p = document.getElementById('modal_barber_p');
    const err = document.getElementById('blmError');
    if (u) u.value = '';
    if (p) p.value = '';
    if (err) { err.style.display = 'none'; err.textContent = ''; }
    modal.classList.add('open');
    setTimeout(() => { if (u) u.focus(); }, 60);
}

function closeBarberLoginModal() {
    const modal = document.getElementById('barberLoginModal');
    if (modal) modal.classList.remove('open');
}

function openAdminLoginModal() {
    const modal = document.getElementById('adminLoginModal');
    if (!modal) return;
    const u = document.getElementById('modal_admin_u');
    const p = document.getElementById('modal_admin_p');
    const err = document.getElementById('almError');
    if (u) u.value = '';
    if (p) p.value = '';
    if (err) { err.style.display = 'none'; err.textContent = ''; }
    modal.classList.add('open');
    setTimeout(() => { if (u) u.focus(); }, 60);
}

function closeAdminLoginModal() {
    const modal = document.getElementById('adminLoginModal');
    if (modal) modal.classList.remove('open');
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
    renderFooter();
}

function renderNav() {
    const nav = document.getElementById('navLinks');
    if (!nav) return;
    if (!currentUser || currentUser.role === 'client') {
        nav.innerHTML = `<a href="#client" class="btn btn-sm btn-outline">${esc(t('searchBarbersNav'))}</a>`;
        return;
    }
    let links = `<span class="muted">${esc(currentUser.name || currentUser.username)}</span>`;
    if (currentUser.role === 'barber') {
        links += `<a href="#barber_edit/${encodeURIComponent(currentUser.id)}" class="btn btn-sm btn-outline">${esc(t('barberPanelNav'))}</a>`;
        links += `<a href="#barber/${encodeURIComponent(currentUser.id)}" class="btn btn-sm btn-outline">${esc(t('myProfileNav'))}</a>`;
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
    const [route, param, subParam] = hash.split('/');

    if (route === 'home' || route === 'client') {
        return renderClientPage();
    }
    if (route === 'barber' && param) return renderBarberProfile(decodeURIComponent(param), subParam || 'services');
    if (route === 'barber_edit' && param) return renderBarberPanel(decodeURIComponent(param));
    if (route === 'barber_panel') {
        if (currentUser && currentUser.role === 'barber') {
            return renderBarberPanel(currentUser.id);
        }
        renderClientPage();
        openBarberLoginModal();
        return;
    }
    if (route === 'admin') {
        if (currentUser && currentUser.role === 'admin') return renderAdminPanel();
        renderClientPage();
        openAdminLoginModal();
        return;
    }

    return renderClientPage();
}

async function performRoleLogin(role, username, password) {
    const paths = { barber: 'users/barbers', admin: 'users/admins' };
    if (!paths[role]) {
        flash('error', 'Неверная роль.');
        return false;
    }

    const all = (await dbGet(paths[role])) || {};
    let found = null;
    for (const [id, rec] of Object.entries(all)) {
        if (rec && (rec.username || '').toLowerCase() === username.toLowerCase()) {
            found = { ...rec, id, role };
            break;
        }
    }

    if (!found || found.password_plain !== password) {
        flash('error', 'Неверный логин или пароль.');
        return false;
    }

    saveUser({ ...found, anonymous: false });
    if (role === 'barber') {
        navigate(`barber_edit/${encodeURIComponent(found.id)}`);
    } else {
        navigate('admin');
    }
    return true;
}

async function handleLogin(e, role) {
    e.preventDefault();
    const username = document.getElementById(`l_${role}_u`).value.trim();
    const password = document.getElementById(`l_${role}_p`).value;
    await performRoleLogin(role, username, password);
}

async function handleBarberModalLogin(e) {
    e.preventDefault();
    const err = document.getElementById('blmError');
    if (err) { err.style.display = 'none'; err.textContent = ''; }
    const username = document.getElementById('modal_barber_u').value.trim();
    const password = document.getElementById('modal_barber_p').value;
    const ok = await performRoleLogin('barber', username, password);
    if (ok) {
        closeBarberLoginModal();
    } else if (err) {
        err.textContent = 'Неверный логин или пароль.';
        err.style.display = 'block';
    }
}

async function handleAdminModalLogin(e) {
    e.preventDefault();
    const err = document.getElementById('almError');
    if (err) { err.style.display = 'none'; err.textContent = ''; }
    const username = document.getElementById('modal_admin_u').value.trim();
    const password = document.getElementById('modal_admin_p').value;
    const ok = await performRoleLogin('admin', username, password);
    if (ok) {
        closeAdminLoginModal();
    } else if (err) {
        err.textContent = 'Неверный логин или пароль.';
        err.style.display = 'block';
    }
}

// --- PAGE: CLIENT ---
async function renderClientPage() {
    getOrCreateClientIdentity();
    renderNav();

    const [barbersObj, reviewsObj, bookingsObj] = await Promise.all([
        dbGet('users/barbers'),
        dbGet('reviews'),
        dbGet('bookings')
    ]);

    const barbers = Object.entries(barbersObj || {}).map(([id, b]) => {
        const ratingInfo = computeBarberRating(id, reviewsObj);
        const minPrice = getBarberMinPrice(b);
        return {
            ...b,
            id,
            avg_rating: ratingInfo.avg,
            review_count: ratingInfo.count,
            min_price: minPrice
        };
    });

    window._allBarbersCache = barbers;

    const eligibleBookings = findEligibleReviewBookings(bookingsObj);
    const reviewPromptHtml = eligibleBookings.length
        ? (() => {
            const first = eligibleBookings[0];
            const b = (barbersObj || {})[first.barber_id];
            const bName = getBarberDisplayName(b, first.barber_id);
            return `
            <div class="review-banner">
                <div>
                    <strong>⭐ ${esc(t('reviewEligibleBanner'))}</strong>
                    <div class="muted">${esc(bName)} · ${esc(first.service_name || '')}</div>
                </div>
                <a href="#barber/${encodeURIComponent(first.barber_id)}/reviews" class="btn btn-sm">${esc(t('leaveReviewTitle'))}</a>
            </div>`;
        })()
        : '';

    document.getElementById('app').innerHTML = `
        <h1>${esc(t('clientDashboard'))}</h1>
        ${reviewPromptHtml}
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

        <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:10px;">
                <h2 style="margin-bottom:0;">${esc(t('topBarbersTitle'))}</h2>
                <div class="sort-bar" style="margin-bottom:0;">
                    <button type="button" class="sort-btn ${window._topBarbersSort === 'rating' ? 'active' : ''}" id="sortBtnRating" onclick="setTopBarbersSort('rating')">${esc(t('sortByRating'))}</button>
                    <button type="button" class="sort-btn ${window._topBarbersSort === 'price' ? 'active' : ''}" id="sortBtnPrice" onclick="setTopBarbersSort('price')">${esc(t('sortByPrice'))}</button>
                </div>
            </div>
            <div id="topBarbersList" class="grid"></div>
        </div>

        <div class="card">
            <h2>${esc(t('searchTitle'))}</h2>
            <div style="display:flex; gap:10px; margin-bottom:18px;">
                <input type="text" id="searchQuery" placeholder="${esc(t('searchPlaceholder'))}" oninput="filterClientSearch()">
            </div>
            <div id="barbersList" class="grid"></div>
        </div>
    `;
    renderTopBarbers();
    filterClientSearch();
}

function setTopBarbersSort(mode) {
    window._topBarbersSort = mode === 'price' ? 'price' : 'rating';
    const rBtn = document.getElementById('sortBtnRating');
    const pBtn = document.getElementById('sortBtnPrice');
    if (rBtn) rBtn.classList.toggle('active', window._topBarbersSort === 'rating');
    if (pBtn) pBtn.classList.toggle('active', window._topBarbersSort === 'price');
    renderTopBarbers();
}

function renderBarberCardHtml(b, rank = null) {
    const fullName = getBarberDisplayName(b, b.id);
    const hasRating = b.review_count > 0;
    const hasPrice = Number.isFinite(b.min_price);
    const ratingBadge = hasRating
        ? `<span class="rating-pill">★ ${b.avg_rating.toFixed(1)} (${b.review_count})</span>`
        : `<span class="badge" style="background:rgba(255,255,255,0.06); color:var(--text-muted);">${esc(t('noRatingsYet'))}</span>`;
    const priceBadge = hasPrice
        ? `<span class="price-pill">${esc(t('priceFrom'))} ${esc(formatMoney(b.min_price))}</span>`
        : `<span class="muted" style="font-size:0.82rem;">${esc(t('priceNotSet'))}</span>`;
    const rankHtml = rank !== null
        ? `<span class="rank-badge ${rank <= 3 ? 'rank-top' : ''}">#${rank}</span>`
        : '';

    return `
        <div class="card" style="margin:0;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:8px;">
                <div style="display:flex; align-items:center; gap:12px;">
                    ${b.avatar ? `<img src="${esc(b.avatar)}" class="avatar-preview" style="width:48px; height:48px;" alt="">` : ''}
                    <div>
                        <h3 style="margin-bottom:2px;">${esc(fullName)}</h3>
                        <p class="muted">@${esc(b.username || b.id)}</p>
                    </div>
                </div>
                ${rankHtml}
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; margin-bottom:8px;">
                ${ratingBadge}
                ${priceBadge}
            </div>
            <p class="muted">📍 ${esc(b.workplace_name ? `${b.workplace_name} — ` : '')}${esc(b.address || t('locationNotSet'))}</p>
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
                <a href="#barber/${encodeURIComponent(b.id)}" class="btn btn-sm">${esc(t('bookBtn'))}</a>
                ${b.phone ? `<a href="tel:${esc(cleanPhoneHref(b.phone))}" class="btn btn-sm btn-call">${esc(t('callBarberBtn'))}</a>` : ''}
            </div>
        </div>`;
}

function renderTopBarbers() {
    const box = document.getElementById('topBarbersList');
    if (!box) return;
    const list = [...(window._allBarbersCache || [])];
    if (window._topBarbersSort === 'price') {
        list.sort((a, b) => {
            if (a.min_price !== b.min_price) return a.min_price - b.min_price;
            return b.avg_rating - a.avg_rating;
        });
    } else {
        list.sort((a, b) => {
            const aRated = a.review_count > 0 ? 1 : 0;
            const bRated = b.review_count > 0 ? 1 : 0;
            if (aRated !== bRated) return bRated - aRated;
            if (b.avg_rating !== a.avg_rating) return b.avg_rating - a.avg_rating;
            if (b.review_count !== a.review_count) return b.review_count - a.review_count;
            return a.min_price - b.min_price;
        });
    }
    box.innerHTML = list.length
        ? list.map((b, idx) => renderBarberCardHtml(b, idx + 1)).join('')
        : `<p class="muted">${esc(t('noBarbersFound'))}</p>`;
}

function filterClientSearch() {
    const q = (document.getElementById('searchQuery')?.value || '').toLowerCase();
    const barbers = (window._allBarbersCache || []).filter(b =>
        (`${b.first_name || ''} ${b.last_name || ''} ${b.username || ''} ${b.workplace_name || ''} ${b.address || ''}`).toLowerCase().includes(q)
    );

    const listEl = document.getElementById('barbersList');
    if (!listEl) return;
    listEl.innerHTML = barbers.length
        ? barbers.map(b => renderBarberCardHtml(b)).join('')
        : `<p class="muted">${esc(t('noBarbersFound'))}</p>`;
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
                <h3>${esc(getBarberDisplayName(b, b.id))}</h3>
                <p class="muted">${esc(b.address || t('locationNotSet'))}</p>
                <p style="color:var(--accent); font-weight:700;">~ ${b.dist.toFixed(1)} км</p>
                ${b.review_count > 0 ? `<div style="margin-top:6px;"><span class="rating-pill">★ ${b.avg_rating.toFixed(1)} (${b.review_count})</span></div>` : ''}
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

// --- PAGE: BARBER PUBLIC PROFILE (CLIENT VIEW) ---
async function renderBarberProfile(barberId, activeTab = 'services') {
    getOrCreateClientIdentity();
    renderNav();

    const [b, reviewsObj, bookingsObj] = await Promise.all([
        dbGet(`users/barbers/${barberId}`),
        dbGet('reviews'),
        dbGet('bookings')
    ]);
    if (!b) return flash('error', 'Барбер не найден.');

    window._currentBarberSlots = b.time_slots || [];
    window._selectedReviewRating = 5;
    const fullName = getBarberDisplayName(b, barberId);
    const ratingInfo = computeBarberRating(barberId, reviewsObj);
    const barberReviews = Object.entries(reviewsObj || {})
        .map(([id, r]) => (r ? { ...r, _id: id } : null))
        .filter(r => r && r.barber_id === barberId)
        .sort((a, b2) => Number(b2.created_ts || 0) - Number(a.created_ts || 0));

    const eligibleBookings = findEligibleReviewBookings(bookingsObj, barberId);
    const activeBookingForReview = eligibleBookings[0] || null;

    const servicesHtml = (b.services || []).length
        ? b.services.map(s => `
            <div class="service-row">
                <div>
                    <strong>${esc(s.name)}</strong>
                    ${s.duration ? `<div class="muted" style="font-size:0.85rem;">⏱️ ${esc(s.duration)}</div>` : ''}
                </div>
                <div style="display:flex; align-items:center; gap:14px;">
                    <span style="color:var(--accent); font-weight:700;">${esc(s.price)}</span>
                    <button class="btn btn-sm" onclick="openBookingModal('${escJs(barberId)}', '${escJs(s.name)}', '${escJs(s.price)}', '${escJs(s.duration || '')}')">${esc(t('bookNowBtn'))}</button>
                </div>
            </div>`).join('')
        : `<p class="muted">${esc(t('noServicesYet'))}</p>`;

    const mapBtn = (b.lat && b.lng)
        ? `<button type="button" class="btn btn-sm btn-outline" style="margin-top:8px;" onclick="openLocationMapModal(null, ${Number(b.lat)}, ${Number(b.lng)}, '${escJs(b.address || '')}')">${esc(t('showOnMapBtn'))}</button>`
        : '';

    const callBtn = b.phone
        ? `<a href="tel:${esc(cleanPhoneHref(b.phone))}" class="btn btn-sm btn-call" style="margin-top:8px;">${esc(t('callBarberBtn'))}: ${esc(b.phone)}</a>`
        : '';

    const workPhotosHtml = (b.photos || []).length
        ? `<div class="photo-grid" style="margin-top:12px;">${b.photos.map(u => `<img src="${esc(u)}" alt="">`).join('')}</div>`
        : `<p class="muted" style="margin-top:8px;">Фотографии пока не добавлены.</p>`;

    const diplomasHtml = (!b.hide_diplomas && (b.diplomas || []).length)
        ? `<h3 style="margin-top:18px;">${esc(t('diplomasTitle'))}</h3><ul style="padding-left:18px; margin-top:6px;">${b.diplomas.map(d => `<li>${esc(d)}</li>`).join('')}</ul>`
        : '';

    const socialsHtml = `
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:10px;">
            ${b.instagram ? `<a href="${esc(b.instagram.startsWith('http') ? b.instagram : 'https://instagram.com/' + b.instagram.replace(/^@/, ''))}" target="_blank" rel="noopener" class="btn btn-sm btn-outline">📸 Instagram: ${esc(b.instagram)}</a>` : ''}
            ${b.telegram ? `<a href="${esc(b.telegram.startsWith('http') ? b.telegram : 'https://t.me/' + b.telegram.replace(/^@/, ''))}" target="_blank" rel="noopener" class="btn btn-sm btn-outline">✈️ Telegram: ${esc(b.telegram)}</a>` : ''}
        </div>
    `;

    const slotsHtml = (b.time_slots || []).length
        ? `<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;">${b.time_slots.map(s => `<span class="badge badge-success">${esc(s)}</span>`).join('')}</div>`
        : `<p class="muted">Время пока не указано.</p>`;

    const reviewFormHtml = activeBookingForReview
        ? `
        <div class="review-banner" style="display:block; margin-bottom:18px;">
            <h3 style="margin-bottom:4px;">⭐ ${esc(t('leaveReviewTitle'))}</h3>
            <p class="muted" style="margin-bottom:10px;">${esc(t('reviewEligibleBanner'))} (${esc(activeBookingForReview.service_name || '')})</p>
            <form onsubmit="submitBarberReview(event, '${escJs(barberId)}', '${escJs(activeBookingForReview._id)}')">
                <div class="star-picker" id="reviewStarPicker">
                    ${[1, 2, 3, 4, 5].map(n => `<button type="button" class="star-btn active" data-val="${n}" onclick="selectReviewStar(${n})">★</button>`).join('')}
                </div>
                <div class="form-group">
                    <textarea id="reviewComment" rows="3" placeholder="${esc(t('reviewCommentPlaceholder'))}"></textarea>
                </div>
                <button type="submit" class="btn btn-sm">${esc(t('reviewSubmitBtn'))}</button>
            </form>
        </div>`
        : `<p class="muted" style="margin-bottom:14px;">${esc(t('reviewIneligibleNote'))}</p>`;

    const reviewsListHtml = barberReviews.length
        ? barberReviews.map(r => `
            <div class="review-item">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                    <strong>${esc(r.client_name || 'Клиент')}</strong>
                    <span class="review-stars">${esc(renderStarsText(r.rating))}</span>
                </div>
                ${r.comment ? `<p style="margin-top:6px;">${esc(r.comment)}</p>` : ''}
                <div class="muted" style="font-size:0.8rem; margin-top:4px;">${esc(r.created_at || '')}</div>
            </div>`).join('')
        : `<p class="muted">${esc(t('noReviewsYet'))}</p>`;

    const topReviewAlert = (activeBookingForReview && activeTab !== 'reviews')
        ? `<div class="review-banner">
            <div><strong>⭐ ${esc(t('reviewEligibleBanner'))}</strong></div>
            <button type="button" class="btn btn-sm" onclick="switchBarberPublicTab('reviews', document.getElementById('tabBtnReviews'))">${esc(t('leaveReviewTitle'))}</button>
           </div>`
        : '';

    const tabSafe = ['services', 'about', 'time', 'reviews'].includes(activeTab) ? activeTab : 'services';

    document.getElementById('app').innerHTML = `
        ${topReviewAlert}
        <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
                <div style="display:flex; align-items:center; gap:14px;">
                    ${b.avatar ? `<img src="${esc(b.avatar)}" class="avatar-preview" alt="">` : ''}
                    <div>
                        <h1>${esc(fullName)}</h1>
                        <p class="muted">@${esc(b.username || barberId)}</p>
                        <div style="margin-top:6px;">
                            ${ratingInfo.count > 0
                                ? `<span class="rating-pill">★ ${ratingInfo.avg.toFixed(1)} (${ratingInfo.count})</span>`
                                : `<span class="badge" style="background:rgba(255,255,255,0.06); color:var(--text-muted);">${esc(t('noRatingsYet'))}</span>`}
                        </div>
                    </div>
                </div>
                <div>
                    ${b.on_duty ? `<span class="badge badge-success">${esc(t('onDuty'))}</span>` : `<span class="badge badge-danger">${esc(t('offDuty'))}</span>`}
                    ${b.is_busy ? `<span class="badge badge-warning">${esc(t('busy'))}</span>` : `<span class="badge badge-success">${esc(t('free'))}</span>`}
                </div>
            </div>

            <div class="tabs" style="margin-top:18px; margin-bottom:0;">
                <button type="button" class="tab-btn ${tabSafe === 'services' ? 'active' : ''}" onclick="switchBarberPublicTab('services', this)">✂️ Услуги</button>
                <button type="button" class="tab-btn ${tabSafe === 'about' ? 'active' : ''}" onclick="switchBarberPublicTab('about', this)">👤 О барбере</button>
                <button type="button" class="tab-btn ${tabSafe === 'time' ? 'active' : ''}" onclick="switchBarberPublicTab('time', this)">📍 Время и место</button>
                <button type="button" class="tab-btn ${tabSafe === 'reviews' ? 'active' : ''}" id="tabBtnReviews" onclick="switchBarberPublicTab('reviews', this)">⭐ ${esc(t('reviewsTab'))} (${ratingInfo.count})</button>
            </div>
        </div>

        <div id="bpub-services" class="bpub-tab" style="display:${tabSafe === 'services' ? 'block' : 'none'};">
            <div class="card">
                <h2>${esc(t('servicesTitle'))}</h2>
                ${servicesHtml}
            </div>
        </div>

        <div id="bpub-about" class="bpub-tab" style="display:${tabSafe === 'about' ? 'block' : 'none'};">
            <div class="card">
                <h2>О барбере</h2>
                <p><strong>${esc(t('expLabel'))}:</strong> ${esc(b.experience || t('notSpecified'))}</p>
                <p><strong>${esc(t('ageLabel'))}:</strong> ${esc(b.age || t('notSpecified'))}</p>
                ${b.workplace_name ? `<p><strong>${esc(t('workplaceNameLabel'))}:</strong> ${esc(b.workplace_name)}</p>` : ''}
                <p><strong>${esc(t('locationLabel'))}:</strong> ${esc(b.address || t('locationNotSet'))}</p>
                ${callBtn}
                ${socialsHtml}
                ${diplomasHtml}
                <h3 style="margin-top:18px;">Фото места работы / заведения</h3>
                ${workPhotosHtml}
            </div>
        </div>

        <div id="bpub-time" class="bpub-tab" style="display:${tabSafe === 'time' ? 'block' : 'none'};">
            <div class="card">
                <h2>Свободное время и местоположение</h2>
                <p class="muted" style="margin-bottom:8px;">Доступные часы (можно записаться на любую дату вперёд):</p>
                ${slotsHtml}
                <div style="margin-top:18px; padding-top:14px; border-top:1px solid var(--border);">
                    ${b.workplace_name ? `<p><strong>${esc(t('workplaceNameLabel'))}:</strong> ${esc(b.workplace_name)}</p>` : ''}
                    <p><strong>${esc(t('locationLabel'))}:</strong> ${esc(b.address || t('locationNotSet'))}</p>
                    ${mapBtn}
                </div>
            </div>
        </div>

        <div id="bpub-reviews" class="bpub-tab" style="display:${tabSafe === 'reviews' ? 'block' : 'none'};">
            <div class="card">
                <h2>${esc(t('reviewsTitle'))}</h2>
                ${reviewFormHtml}
                ${reviewsListHtml}
            </div>
        </div>
    `;
}

function selectReviewStar(val) {
    window._selectedReviewRating = val;
    document.querySelectorAll('#reviewStarPicker .star-btn').forEach(btn => {
        btn.classList.toggle('active', Number(btn.dataset.val) <= val);
    });
}

async function submitBarberReview(e, barberId, bookingId) {
    e.preventDefault();
    const rating = Number(window._selectedReviewRating) || 0;
    const comment = (document.getElementById('reviewComment')?.value || '').trim();
    if (rating < 1 || rating > 5) return flash('error', 'Выберите оценку от 1 до 5.');

    const bk = await dbGet(`bookings/${bookingId}`);
    if (!bk || !isBookingReviewEligible({ ...bk, _id: bookingId }, barberId)) {
        return flash('error', t('reviewIneligibleNote'));
    }

    await dbPush('reviews', {
        barber_id: barberId,
        booking_id: bookingId,
        client_id: currentUser?.id || bk.client_id || 'anon',
        client_name: bk.client_name || currentUser?.name || 'Клиент',
        rating,
        comment,
        created_at: new Date().toLocaleString('ru-RU'),
        created_ts: Date.now(),
    });

    await dbPatch(`bookings/${bookingId}`, {
        reviewed: true,
        reviewed_at: Date.now(),
    });

    flash('success', t('reviewSentMsg'));
    renderBarberProfile(barberId, 'reviews');
}

function switchBarberPublicTab(tab, btn) {
    document.querySelectorAll('.bpub-tab').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.tabs .tab-btn').forEach(el => el.classList.remove('active'));
    const panel = document.getElementById(`bpub-${tab}`);
    if (panel) panel.style.display = 'block';
    if (btn) btn.classList.add('active');
}

window._bookingModalBookingsCache = {};

async function openBookingModal(barberId, name, price, duration = '') {
    document.getElementById('modalBarberId').value = barberId;
    document.getElementById('modalServiceName').value = name;
    document.getElementById('modalServicePrice').value = price;
    document.getElementById('modalServiceDuration').value = duration || '';
    document.getElementById('modalServiceLabel').textContent = `${name} — ${price}${duration ? ` (${duration})` : ''}`;
    document.getElementById('bookClientName').value = '';
    document.getElementById('bookClientPhone').value = '';
    document.getElementById('bookComment').value = '';

    const defaultSlot = getBookingTimePlusMinutes(15);
    const today = getTodayKey();
    const dateInput = document.getElementById('bookDate');
    const timeInput = document.getElementById('bookTimeInput');
    dateInput.min = today;
    dateInput.value = defaultSlot.dateKey;
    timeInput.value = defaultSlot.timeStr;

    const submitBtn = document.getElementById('bookSubmitBtn');
    if (submitBtn) {
        submitBtn.style.display = 'inline-flex';
        submitBtn.disabled = false;
        submitBtn.textContent = t('bookNowBtn');
    }

    const conflictEl = document.getElementById('bookConflictAlert');
    if (conflictEl) { conflictEl.style.display = 'none'; conflictEl.textContent = ''; }

    document.getElementById('bookingModal').classList.add('open');

    // Fetch fresh bookings so busy/unclosed times are accurately blocked
    const allBookings = (await dbGet('bookings')) || {};
    window._bookingModalBookingsCache = allBookings;
    refreshBookingAvailability();
}

function pickPresetSlot(timeStr) {
    const timeInput = document.getElementById('bookTimeInput');
    if (!timeInput) return;
    timeInput.value = timeStr;
    refreshBookingAvailability();
}

function refreshBookingAvailability() {
    const barberId = document.getElementById('modalBarberId')?.value || '';
    const dateKey = document.getElementById('bookDate')?.value || getTodayKey();
    const timeStr = document.getElementById('bookTimeInput')?.value || '';
    const durationMin = parseDurationMinutes(document.getElementById('modalServiceDuration')?.value || '');
    const allBookings = window._bookingModalBookingsCache || {};

    // Render barber preset slots with live busy markers
    const slots = window._currentBarberSlots || [];
    const presetWrap = document.getElementById('bookPresetSlotsWrap');
    const presetBox = document.getElementById('bookPresetSlots');
    if (presetWrap && presetBox) {
        if (slots.length) {
            presetWrap.style.display = 'block';
            presetBox.innerHTML = slots.map(s => {
                const c = findTimeConflict(allBookings, barberId, dateKey, s, durationMin);
                const selected = s === timeStr;
                return `<button type="button" class="slot-chip ${c ? 'busy' : ''} ${selected && !c ? 'selected' : ''}" ${c ? 'disabled' : `onclick="pickPresetSlot('${escJs(s)}')"`}>${esc(s)}${c ? ' 🔒' : ''}</button>`;
            }).join('');
        } else {
            presetWrap.style.display = 'none';
            presetBox.innerHTML = '';
        }
    }

    // Show busy (non-completed) bookings for the selected date
    const busyBox = document.getElementById('bookBusyBox');
    const dayBookings = getBarberDateBookings(allBookings, barberId, dateKey);
    if (busyBox) {
        if (dayBookings.length) {
            busyBox.style.display = 'block';
            busyBox.innerHTML = `<strong>${esc(t('busyTimesTitle'))}</strong><div class="busy-times-list">${dayBookings.map(bk => {
                const stLabel = getBookingStatusLabel(bk.status);
                return `<span class="badge badge-danger">${esc(bk.time_slot || '—')} (${esc(stLabel)})</span>`;
            }).join('')}</div>`;
        } else {
            busyBox.style.display = 'none';
            busyBox.innerHTML = '';
        }
    }

    // Check conflict for currently chosen date & time
    const conflictEl = document.getElementById('bookConflictAlert');
    const submitBtn = document.getElementById('bookSubmitBtn');
    const conflict = timeStr ? findTimeConflict(allBookings, barberId, dateKey, timeStr, durationMin) : null;
    if (submitBtn) submitBtn.style.display = 'inline-flex';
    if (conflict) {
        if (conflictEl) {
            conflictEl.textContent = `${t('timeConflictMsg')} (${formatDateRu(dateKey)} ${conflict.time_slot || ''})`;
            conflictEl.style.display = 'block';
        }
        if (submitBtn) submitBtn.disabled = true;
    } else {
        if (conflictEl) {
            conflictEl.style.display = 'none';
            conflictEl.textContent = '';
        }
        if (submitBtn) submitBtn.disabled = false;
    }
}

function closeBookingModal() {
    document.getElementById('bookingModal').classList.remove('open');
}

async function submitBooking(e) {
    e.preventDefault();
    const client = getOrCreateClientIdentity();
    const barberId = document.getElementById('modalBarberId').value;
    const serviceName = document.getElementById('modalServiceName').value;
    const servicePrice = document.getElementById('modalServicePrice').value;
    const serviceDuration = document.getElementById('modalServiceDuration').value || '';
    const durationMin = parseDurationMinutes(serviceDuration);
    const clientName = document.getElementById('bookClientName').value.trim();
    const clientPhone = document.getElementById('bookClientPhone').value.trim();
    const bookDate = document.getElementById('bookDate').value || getTodayKey();
    const timeSlot = (document.getElementById('bookTimeInput').value || '').trim();
    const comment = document.getElementById('bookComment').value.trim();

    if (!timeSlot) {
        flash('error', 'Выберите время стрижки.');
        return;
    }

    // Re-fetch live bookings right before saving to prevent double bookings
    const liveBookings = (await dbGet('bookings')) || {};
    window._bookingModalBookingsCache = liveBookings;
    const conflict = findTimeConflict(liveBookings, barberId, bookDate, timeSlot, durationMin);
    if (conflict) {
        refreshBookingAvailability();
        flash('error', t('timeConflictMsg'));
        return;
    }

    const scheduledDateObj = new Date(`${bookDate}T${timeSlot}:00`);
    const scheduledTs = Number.isFinite(scheduledDateObj.getTime()) ? scheduledDateObj.getTime() : Date.now() + 15 * 60 * 1000;
    const minsAhead = Math.round((scheduledTs - Date.now()) / 60000);

    const pushed = await dbPush('bookings', {
        barber_id: barberId,
        client_id: client.id,
        client_name: clientName,
        client_phone: clientPhone,
        service_name: serviceName,
        service_price: servicePrice,
        service_duration: serviceDuration,
        duration_min: durationMin,
        time_slot: timeSlot,
        scheduled_at_ts: scheduledTs,
        comment,
        source: 'online',
        status: 'waiting',
        reviewed: false,
        date_key: bookDate,
        created_at: new Date().toLocaleString('ru-RU'),
    });

    if (pushed && pushed.name) {
        addLocalMyBookingId(pushed.name);
    }

    closeBookingModal();

    const isAround15Min = minsAhead >= 10 && minsAhead <= 20;
    const msg = isAround15Min
        ? `${t('booked15MinMsg')} (${formatDateRu(bookDate)} в ${timeSlot} — «${serviceName}»)`
        : `Вы записаны на сеанс: ${formatDateRu(bookDate)} в ${timeSlot} («${serviceName}»).`;
    flash('success', msg, 10000);
    showToastBanner(msg, 9000);
}

// --- PAGE: BARBER PANEL ---
window._barberAvatarDraft = '';
window._barberPhotosDraft = [];
window._barberBookingFilter = 'all';

function setBarberBookingFilter(stage) {
    window._barberBookingFilter = stage;
    const bid = getEditingBarberId();
    if (bid) renderBarberPanel(bid);
}

function getEditingBarberId() {
    return window._editingBarberId || (currentUser && currentUser.role === 'barber' ? currentUser.id : null);
}

async function renderBarberPanel(barberId) {
    const bid = barberId || getEditingBarberId();
    if (!bid) return navigate('home');
    window._editingBarberId = bid;

    const [b, allBookings, reviewsObj] = await Promise.all([
        dbGet(`users/barbers/${bid}`),
        dbGet('bookings'),
        dbGet('reviews')
    ]);
    if (!b) return flash('error', 'Барбер не найден.');

    const barber = b;
    const services = barber.services || [];
    const slots = barber.time_slots || [];
    const myClients = barber.clients || [];
    const stats = computeBarberStats(bid, allBookings);
    const ratingInfo = computeBarberRating(bid, reviewsObj);
    const barberReviews = Object.values(reviewsObj || {})
        .filter(r => r && r.barber_id === bid)
        .sort((a, b2) => Number(b2.created_ts || 0) - Number(a.created_ts || 0));

    const myBookings = Object.entries(allBookings || {})
        .filter(([, x]) => x && x.barber_id === bid)
        .map(([bkId, x]) => ({ ...x, _id: bkId, _status: normalizeBookingStatus(x.status) }))
        .reverse();

    const countWaiting = myBookings.filter(bk => bk._status === 'waiting').length;
    const countProgress = myBookings.filter(bk => bk._status === 'in_progress').length;
    const countCompleted = myBookings.filter(bk => bk._status === 'completed').length;
    const activeFilter = window._barberBookingFilter || 'all';
    const filteredBookings = activeFilter === 'all'
        ? myBookings
        : myBookings.filter(bk => bk._status === activeFilter);

    const defaultMoSlot = getBookingTimePlusMinutes(15);

    window._barberAvatarDraft = barber.avatar || '';
    window._barberPhotosDraft = Array.isArray(barber.photos) ? [...barber.photos] : [];
    window._barberClientsCache = myClients;
    window._barberServicesCache = services;

    const barberPublicUrl = getPublicPageUrl(`barber/${encodeURIComponent(bid)}`);
    const barberEditUrl = getPublicPageUrl(`barber_edit/${encodeURIComponent(bid)}`);
    const barberTitle = getBarberDisplayName(barber, bid);

    document.getElementById('app').innerHTML = `
        <h1>${esc(t('barberCabinet'))} — ${esc(barberTitle)}</h1>
        <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
                <h2 style="margin-bottom:0;">${esc(t('todayStatsTitle'))}</h2>
                ${ratingInfo.count > 0
                    ? `<span class="rating-pill">★ ${ratingInfo.avg.toFixed(1)} (${ratingInfo.count})</span>`
                    : `<span class="badge" style="background:rgba(255,255,255,0.06); color:var(--text-muted);">${esc(t('noRatingsYet'))}</span>`}
            </div>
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
                    <div class="muted">${esc(t('monthClientsLabel'))}</div>
                    <div class="stat-val">${stats.monthClients}</div>
                </div>
                <div class="stat-box">
                    <div class="muted">${esc(t('monthEarningsLabel'))}</div>
                    <div class="stat-val">${esc(formatMoney(stats.monthEarnings))}</div>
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
                    <div class="grid-2">
                        <div class="form-group"><label>Instagram</label><input type="text" id="bp_ig" placeholder="@username" value="${esc(barber.instagram || '')}"></div>
                        <div class="form-group"><label>Telegram</label><input type="text" id="bp_tg" placeholder="@username" value="${esc(barber.telegram || '')}"></div>
                    </div>
                    <div class="form-group">
                        <label>${esc(t('workplaceNameLabel'))}</label>
                        <input type="text" id="bp_workplace" placeholder="..." value="${esc(barber.workplace_name || '')}">
                    </div>

                    ${renderLocationPickerWidget('bp', barber.address, barber.lat, barber.lng)}

                    <div class="form-group">
                        <label>${esc(t('workPhotosLabel'))} <span id="bp_photo_counter" class="photo-counter need">0 / ${MIN_WORKPLACE_PHOTOS}</span></label>
                        <p class="muted" style="font-size:0.83rem; margin-bottom:8px;">${esc(t('workPhotosHint'))}</p>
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
                        <div class="grid-2">
                            <div class="form-group"><label>${esc(t('dateLabel'))}</label><input type="date" id="mo_date" value="${esc(defaultMoSlot.dateKey)}" required></div>
                            <div class="form-group"><label>${esc(t('timeLabel'))}</label><input type="time" id="mo_time" value="${esc(defaultMoSlot.timeStr)}" required></div>
                        </div>
                        <div class="form-group">
                            <label>${esc(t('addOrderStatusLabel'))}</label>
                            <select id="mo_status">
                                <option value="waiting" selected>${esc(t('stageWaiting'))}</option>
                                <option value="in_progress">${esc(t('stageInProgress'))}</option>
                                <option value="completed">${esc(t('stageCompleted'))}</option>
                            </select>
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
                        <input type="text" id="srv_name" placeholder="Стрижка" style="flex:2; min-width:120px;" required>
                        <input type="text" id="srv_price" placeholder="50 000" style="flex:1; min-width:90px;" required>
                        <input type="text" id="srv_dur" placeholder="${esc(t('serviceDurationLabel'))}" style="flex:1; min-width:100px;">
                        <button type="submit" class="btn btn-sm">${esc(t('addBtn'))}</button>
                    </form>
                    ${services.map((s, i) => `<div class="service-row"><span>${esc(s.name)}${s.duration ? ` <span class="muted">(${esc(s.duration)})</span>` : ''} — <strong>${esc(s.price)}</strong></span><button class="btn btn-sm btn-danger" onclick="delBarberService(${i})">${esc(t('delBtn'))}</button></div>`).join('')}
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

        ${renderQrSectionHtml('barberQrBox', barberPublicUrl, barberEditUrl, barberTitle, `qr-barber-${bid}`)}

        <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
                <h2 style="margin-bottom:0;">${esc(t('bookingsTitle'))} (${myBookings.length})</h2>
                <div class="sort-bar" style="margin-bottom:0;">
                    <button type="button" class="sort-btn ${activeFilter === 'all' ? 'active' : ''}" onclick="setBarberBookingFilter('all')">${esc(t('stageAll'))} (${myBookings.length})</button>
                    <button type="button" class="sort-btn ${activeFilter === 'waiting' ? 'active' : ''}" onclick="setBarberBookingFilter('waiting')">${esc(t('stageWaiting'))} (${countWaiting})</button>
                    <button type="button" class="sort-btn ${activeFilter === 'in_progress' ? 'active' : ''}" onclick="setBarberBookingFilter('in_progress')">${esc(t('stageInProgress'))} (${countProgress})</button>
                    <button type="button" class="sort-btn ${activeFilter === 'completed' ? 'active' : ''}" onclick="setBarberBookingFilter('completed')">${esc(t('stageCompleted'))} (${countCompleted})</button>
                </div>
            </div>
            ${filteredBookings.length ? filteredBookings.map(bk => {
                const st = bk._status;
                const isNewOnline = st === 'waiting' && bk.source !== 'manual';
                const whenText = `${bk.date_key ? formatDateRu(bk.date_key) : '—'}${bk.time_slot ? ` в ${bk.time_slot}` : ''}`;
                return `
                <div class="booking-card-row status-${st}">
                    <div style="flex:1; min-width:220px;">
                        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                            <strong style="font-size:1.02rem;">${esc(bk.client_name)}</strong>
                            ${bk.client_phone ? `<span class="muted">${esc(bk.client_phone)}</span>` : ''}
                        </div>
                        <div class="booking-when-pill">📅 ${esc(t('bookedForLabel'))}: ${esc(whenText)}</div>
                        <div>${esc(bk.service_name)} — <strong style="color:var(--accent);">${esc(bk.service_price || '0')}</strong>${bk.service_duration ? ` <span class="muted">(${esc(bk.service_duration)})</span>` : ''}</div>
                        <div style="margin-top:6px; display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                            ${isNewOnline ? `<span class="badge badge-warning">${esc(t('newBookingBadge'))}</span>` : ''}
                            <span class="badge ${getBookingStatusBadgeClass(st)}">${esc(getBookingStatusLabel(st))}</span>
                            <span class="badge" style="background:rgba(255,255,255,0.08); color:var(--text-muted);">${esc(bk.source === 'manual' ? t('manualBadge') : t('onlineBadge'))}</span>
                            <span class="muted" style="font-size:0.78rem;">Создан: ${esc(bk.created_at || '')}</span>
                        </div>
                        ${bk.comment ? `<div class="muted" style="margin-top:6px;">💬 ${esc(bk.comment)}</div>` : ''}
                    </div>
                    <div style="display:flex; flex-direction:column; gap:8px; align-items:flex-end;">
                        <div class="stage-btns">
                            <button type="button" class="stage-btn ${st === 'waiting' ? 'active-waiting' : ''}" onclick="setBookingStatus('${escJs(bk._id)}', 'waiting')">${esc(t('stageWaiting'))}</button>
                            <button type="button" class="stage-btn ${st === 'in_progress' ? 'active-in_progress' : ''}" onclick="setBookingStatus('${escJs(bk._id)}', 'in_progress')">${esc(t('stageInProgress'))}</button>
                            <button type="button" class="stage-btn ${st === 'completed' ? 'active-completed' : ''}" onclick="setBookingStatus('${escJs(bk._id)}', 'completed')">${esc(t('stageCompleted'))}</button>
                        </div>
                        <div style="display:flex; gap:6px; align-items:center;">
                            ${bk.client_phone ? `<a href="tel:${esc(cleanPhoneHref(bk.client_phone))}" class="btn btn-sm btn-call">📞</a>` : ''}
                            <button type="button" class="btn btn-sm btn-danger" onclick="deleteBooking('${escJs(bk._id)}')">✕</button>
                        </div>
                    </div>
                </div>`;
            }).join('') : `<p class="muted">${esc(t('noBookings'))}</p>`}
        </div>

        <div class="card">
            <h2>${esc(t('reviewsTitle'))} (${ratingInfo.count})</h2>
            ${barberReviews.length ? barberReviews.map(r => `
                <div class="review-item">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                        <strong>${esc(r.client_name || 'Клиент')}</strong>
                        <span class="review-stars">${esc(renderStarsText(r.rating))}</span>
                    </div>
                    ${r.comment ? `<p style="margin-top:6px;">${esc(r.comment)}</p>` : ''}
                    <div class="muted" style="font-size:0.8rem; margin-top:4px;">${esc(r.created_at || '')}</div>
                </div>`).join('') : `<p class="muted">${esc(t('noReviewsYet'))}</p>`}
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
    const counter = document.getElementById('bp_photo_counter');
    const photos = window._barberPhotosDraft || [];
    if (counter) {
        counter.textContent = `${photos.length} / ${MIN_WORKPLACE_PHOTOS}`;
        counter.className = `photo-counter ${photos.length >= MIN_WORKPLACE_PHOTOS ? 'ok' : 'need'}`;
    }
    if (!box) return;
    box.innerHTML = photos.map((src, idx) => `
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
    const bid = getEditingBarberId();
    if (!bid) return;

    const photos = window._barberPhotosDraft || [];
    if (photos.length < MIN_WORKPLACE_PHOTOS) {
        flash('error', t('minPhotosError'));
        return;
    }

    const diplomas = document.getElementById('bp_dip').value.split('\n').map(s => s.trim()).filter(Boolean);
    await dbPatch(`users/barbers/${bid}`, {
        first_name: document.getElementById('bp_fn').value.trim(),
        last_name: document.getElementById('bp_ln').value.trim(),
        phone: document.getElementById('bp_phone').value.trim(),
        age: document.getElementById('bp_age').value.trim(),
        experience: document.getElementById('bp_exp').value.trim(),
        instagram: document.getElementById('bp_ig').value.trim(),
        telegram: document.getElementById('bp_tg').value.trim(),
        workplace_name: document.getElementById('bp_workplace').value.trim(),
        address: document.getElementById('bp_addr').value.trim(),
        lat: parseFloat(document.getElementById('bp_lat').value) || 0,
        lng: parseFloat(document.getElementById('bp_lng').value) || 0,
        avatar: window._barberAvatarDraft || '',
        photos,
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
    const bid = getEditingBarberId();
    if (!bid) return;
    const name = document.getElementById('bc_name').value.trim();
    const phone = document.getElementById('bc_phone').value.trim();
    if (!name) return;
    const clients = (await dbGet(`users/barbers/${bid}/clients`)) || [];
    clients.push({ name, phone });
    await dbSet(`users/barbers/${bid}/clients`, clients);
    renderBarberPanel(bid);
}

async function delBarberClient(idx) {
    const bid = getEditingBarberId();
    if (!bid) return;
    const clients = (await dbGet(`users/barbers/${bid}/clients`)) || [];
    clients.splice(idx, 1);
    await dbSet(`users/barbers/${bid}/clients`, clients);
    renderBarberPanel(bid);
}

async function addManualOrder(e) {
    e.preventDefault();
    const bid = getEditingBarberId();
    if (!bid) return;
    const clientName = document.getElementById('mo_name').value.trim();
    const clientPhone = document.getElementById('mo_phone').value.trim();
    const serviceName = document.getElementById('mo_srv_name').value.trim();
    const servicePrice = document.getElementById('mo_srv_price').value.trim();
    const dateKey = document.getElementById('mo_date').value || getTodayKey();
    const timeSlot = document.getElementById('mo_time').value.trim();
    const status = normalizeBookingStatus(document.getElementById('mo_status')?.value || 'waiting');

    if (status !== 'completed' && timeSlot) {
        const liveBookings = (await dbGet('bookings')) || {};
        const conflict = findTimeConflict(liveBookings, bid, dateKey, timeSlot, 30);
        if (conflict) {
            return flash('error', `${t('timeConflictMsg')} (${formatDateRu(dateKey)} ${conflict.time_slot || ''})`);
        }
    }

    await dbPush('bookings', {
        barber_id: bid,
        client_id: 'walkin',
        client_name: clientName,
        client_phone: clientPhone,
        service_name: serviceName,
        service_price: servicePrice,
        duration_min: 30,
        time_slot: timeSlot,
        comment: '',
        source: 'manual',
        status,
        completed_at: status === 'completed' ? Date.now() : null,
        date_key: dateKey,
        created_at: new Date().toLocaleString('ru-RU'),
    });
    flash('success', `Заказ добавлен (${getBookingStatusLabel(status)}).`);
    renderBarberPanel(bid);
}

async function setBookingStatus(bkId, nextStatus) {
    const bid = getEditingBarberId();
    const normalized = normalizeBookingStatus(nextStatus);
    const patch = {
        status: normalized,
        completed_at: normalized === 'completed' ? Date.now() : null
    };
    await dbPatch(`bookings/${bkId}`, patch);
    flash('success', `Статус обновлён: ${getBookingStatusLabel(normalized)}`);
    renderBarberPanel(bid);
}

async function deleteBooking(bkId) {
    const bid = getEditingBarberId();
    await fetch(`${DB_URL}/bookings/${bkId}.json`, { method: 'DELETE' });
    renderBarberPanel(bid);
}

async function addBarberService(e) {
    e.preventDefault();
    const bid = getEditingBarberId();
    if (!bid) return;
    const services = (await dbGet(`users/barbers/${bid}/services`)) || [];
    const srv = {
        name: document.getElementById('srv_name').value.trim(),
        price: document.getElementById('srv_price').value.trim(),
    };
    const dur = (document.getElementById('srv_dur')?.value || '').trim();
    if (dur) srv.duration = dur;
    services.push(srv);
    await dbSet(`users/barbers/${bid}/services`, services);
    renderBarberPanel(bid);
}

async function delBarberService(idx) {
    const bid = getEditingBarberId();
    if (!bid) return;
    const services = (await dbGet(`users/barbers/${bid}/services`)) || [];
    services.splice(idx, 1);
    await dbSet(`users/barbers/${bid}/services`, services);
    renderBarberPanel(bid);
}

async function addBarberSlot(e) {
    e.preventDefault();
    const bid = getEditingBarberId();
    if (!bid) return;
    const val = document.getElementById('slot_val').value.trim();
    const slots = (await dbGet(`users/barbers/${bid}/time_slots`)) || [];
    if (!slots.includes(val)) slots.push(val);
    await dbSet(`users/barbers/${bid}/time_slots`, slots);
    renderBarberPanel(bid);
}

async function delBarberSlot(idx) {
    const bid = getEditingBarberId();
    if (!bid) return;
    const slots = (await dbGet(`users/barbers/${bid}/time_slots`)) || [];
    slots.splice(idx, 1);
    await dbSet(`users/barbers/${bid}/time_slots`, slots);
    renderBarberPanel(bid);
}

// --- PAGE: ADMIN ---
function renderAdminBarberStatsHtml(barberIds, allBarbers, allBookings, allReviews) {
    let sumTodayClients = 0;
    let sumTodayEarnings = 0;
    let sumMonthEarnings = 0;
    let sumTotalEarnings = 0;

    const rows = barberIds.map(bid => {
        const b = (allBarbers || {})[bid];
        if (!b) return '';
        const st = computeBarberStats(bid, allBookings);
        const rt = computeBarberRating(bid, allReviews);
        sumTodayClients += st.todayClients;
        sumTodayEarnings += st.todayEarnings;
        sumMonthEarnings += st.monthEarnings;
        sumTotalEarnings += st.totalEarnings;
        const name = getBarberDisplayName(b, bid);
        const clientUrl = getPublicPageUrl(`barber/${encodeURIComponent(bid)}`);
        const barberUrl = getPublicPageUrl(`barber_edit/${encodeURIComponent(bid)}`);
        return `
        <div class="service-row" style="flex-wrap:wrap; align-items:flex-start;">
            <div style="flex:1; min-width:220px;">
                <strong>${esc(name)}</strong> <span class="muted">@${esc(b.username || bid)}</span>
                ${rt.count > 0 ? `<span class="rating-pill" style="margin-left:6px;">★ ${rt.avg.toFixed(1)} (${rt.count})</span>` : ''}
                ${b.phone ? `<div class="muted" style="font-size:0.84rem;">📞 ${esc(b.phone)}</div>` : ''}
                <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;">
                    <button type="button" class="btn btn-sm btn-outline" onclick="copyPublicLink('${escJs(clientUrl)}')">📋 ${esc(t('clientLinkLabel').split('(')[0].trim())}</button>
                    <button type="button" class="btn btn-sm btn-outline" onclick="copyPublicLink('${escJs(barberUrl)}')">📋 ${esc(t('barberEditLinkLabel').split('(')[0].trim())}</button>
                </div>
            </div>
            <div style="display:flex; gap:14px; flex-wrap:wrap; align-items:center;">
                <span>${esc(t('todayClientsLabel'))}: <strong>${st.todayClients}</strong></span>
                <span>${esc(t('todayEarningsLabel'))}: <strong style="color:var(--accent);">${esc(formatMoney(st.todayEarnings))}</strong></span>
                <span>${esc(t('monthEarningsLabel'))}: <strong>${esc(formatMoney(st.monthEarnings))}</strong></span>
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
                <div class="muted">${esc(t('totalMonthAll'))}</div>
                <div class="stat-val">${esc(formatMoney(sumMonthEarnings))}</div>
            </div>
            <div class="stat-box">
                <div class="muted">${esc(t('totalEarningsLabel'))}</div>
                <div class="stat-val">${esc(formatMoney(sumTotalEarnings))}</div>
            </div>
        </div>
        ${rows || `<p class="muted">${esc(t('noBarbersFound'))}</p>`}
    `;
}

function dismissCreatedBarberLinks() {
    window._lastCreatedBarberLinks = null;
    const card = document.getElementById('createdBarberLinksCard');
    if (card) card.remove();
}

async function renderAdminPanel() {
    if (!currentUser || currentUser.role !== 'admin') return navigate('home');
    const [admins, barbers, allBookings, allReviews] = await Promise.all([
        dbGet('users/admins'),
        dbGet('users/barbers'),
        dbGet('bookings'),
        dbGet('reviews')
    ]);
    const allBarberIds = Object.keys(barbers || {});

    const createdLinks = window._lastCreatedBarberLinks;
    const createdLinksCardHtml = createdLinks ? `
        <div class="card links-result-card" id="createdBarberLinksCard">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;">
                <h2 style="margin-bottom:0;">${esc(t('createdLinksTitle'))} (@${esc(createdLinks.username)})</h2>
                <button type="button" class="btn btn-sm btn-outline" onclick="dismissCreatedBarberLinks()">✕</button>
            </div>
            <div class="form-group">
                <label>${esc(t('clientLinkLabel'))}</label>
                <div class="link-row">
                    <input type="text" value="${esc(createdLinks.clientUrl)}" readonly onclick="this.select()">
                    <button type="button" class="btn btn-sm" onclick="copyPublicLink('${escJs(createdLinks.clientUrl)}')">${esc(t('copyLinkBtn'))}</button>
                    <a href="${esc(createdLinks.clientUrl)}" class="btn btn-sm btn-outline">${esc(t('openBtn'))}</a>
                </div>
            </div>
            <div class="form-group" style="margin-bottom:0;">
                <label>${esc(t('barberEditLinkLabel'))}</label>
                <div class="link-row">
                    <input type="text" value="${esc(createdLinks.barberUrl)}" readonly onclick="this.select()">
                    <button type="button" class="btn btn-sm" onclick="copyPublicLink('${escJs(createdLinks.barberUrl)}')">${esc(t('copyLinkBtn'))}</button>
                    <a href="${esc(createdLinks.barberUrl)}" class="btn btn-sm btn-outline">${esc(t('openBtn'))}</a>
                </div>
            </div>
        </div>` : '';

    document.getElementById('app').innerHTML = `
        <h1>${esc(t('adminCabinet'))}</h1>
        ${createdLinksCardHtml}
        <div class="card">
            <h2>${esc(t('ownerEarningsTitle'))}</h2>
            ${renderAdminBarberStatsHtml(allBarberIds, barbers, allBookings, allReviews)}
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
            <h2>${esc(t('footerSettingsTitle'))}</h2>
            <form onsubmit="saveAdminFooter(event)">
                <div class="grid-2">
                    <div class="form-group">
                        <label>${esc(t('footerHeadingLabel'))}</label>
                        <input type="text" id="adm_f_heading" placeholder="BARBER PRO" value="${esc(siteSettings.footer_heading || '')}">
                    </div>
                    <div class="form-group">
                        <label>${esc(t('footerAddressLabel'))}</label>
                        <input type="text" id="adm_f_address" placeholder="г. Ташкент, ул. ..." value="${esc(siteSettings.footer_address || '')}">
                    </div>
                </div>
                <div class="form-group">
                    <label>${esc(t('footerRegTextLabel'))}</label>
                    <textarea id="adm_f_text" rows="2" placeholder="${esc(t('footerDefaultRegText'))}">${esc(siteSettings.footer_text || '')}</textarea>
                </div>
                <div class="grid-2">
                    <div class="form-group">
                        <label>Instagram (@username или ссылка)</label>
                        <input type="text" id="adm_f_ig" placeholder="@barber_pro" value="${esc(siteSettings.footer_instagram || '')}">
                    </div>
                    <div class="form-group">
                        <label>Telegram (@username или ссылка)</label>
                        <input type="text" id="adm_f_tg" placeholder="@barber_pro" value="${esc(siteSettings.footer_telegram || '')}">
                    </div>
                </div>
                <div class="grid-2">
                    <div class="form-group">
                        <label>WhatsApp (номер или ссылка)</label>
                        <input type="text" id="adm_f_wa" placeholder="+998901234567" value="${esc(siteSettings.footer_whatsapp || '')}">
                    </div>
                    <div class="form-group">
                        <label>YouTube (@channel или ссылка)</label>
                        <input type="text" id="adm_f_yt" placeholder="@barber_pro" value="${esc(siteSettings.footer_youtube || '')}">
                    </div>
                </div>
                <div class="grid-2">
                    <div class="form-group">
                        <label>TikTok (@username или ссылка)</label>
                        <input type="text" id="adm_f_tt" placeholder="@barber_pro" value="${esc(siteSettings.footer_tiktok || '')}">
                    </div>
                    <div class="form-group">
                        <label>${esc(t('phoneLabel'))}</label>
                        <input type="tel" id="adm_f_phone" placeholder="+998901234567" value="${esc(siteSettings.footer_phone || '')}">
                    </div>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="adm_f_email" placeholder="info@barberpro.uz" value="${esc(siteSettings.footer_email || '')}">
                </div>
                <div class="form-group" style="display:flex; flex-direction:column; gap:6px;">
                    <label><input type="checkbox" id="adm_f_show_btn" ${siteSettings.footer_show_barber_btn !== false ? 'checked' : ''}> ${esc(t('footerShowBarberBtnLabel'))}</label>
                    <label><input type="checkbox" id="adm_f_show_admin_btn" ${siteSettings.footer_show_admin_btn !== false ? 'checked' : ''}> ${esc(t('footerShowAdminBtnLabel'))}</label>
                </div>
                <button type="submit" class="btn btn-block">${esc(t('applyDesignBtn'))}</button>
            </form>
        </div>
        <div class="card">
            <h2>${esc(t('statsTitle'))}</h2>
            <p>${esc(t('tabAdmin'))}: <strong>${Object.keys(admins || {}).length}</strong> | ${esc(t('tabBarber'))}: <strong>${Object.keys(barbers || {}).length}</strong></p>
        </div>
    `;
}

async function saveAdminTheme(e) {
    e.preventDefault();
    const patch = {
        theme: document.getElementById('adm_theme').value,
        site_title: document.getElementById('adm_title').value.trim() || 'BARBER PRO',
        banner_text: document.getElementById('adm_banner').value.trim()
    };
    siteSettings = { ...siteSettings, ...patch };
    await dbPatch('settings', patch);
    applySettings();
    flash('success', 'Дизайн обновлён!');
}

async function saveAdminFooter(e) {
    e.preventDefault();
    const patch = {
        footer_heading: document.getElementById('adm_f_heading').value.trim(),
        footer_address: document.getElementById('adm_f_address').value.trim(),
        footer_text: document.getElementById('adm_f_text').value.trim(),
        footer_instagram: document.getElementById('adm_f_ig').value.trim(),
        footer_telegram: document.getElementById('adm_f_tg').value.trim(),
        footer_whatsapp: document.getElementById('adm_f_wa').value.trim(),
        footer_youtube: document.getElementById('adm_f_yt').value.trim(),
        footer_tiktok: document.getElementById('adm_f_tt').value.trim(),
        footer_phone: document.getElementById('adm_f_phone').value.trim(),
        footer_email: document.getElementById('adm_f_email').value.trim(),
        footer_show_barber_btn: document.getElementById('adm_f_show_btn').checked,
        footer_show_admin_btn: document.getElementById('adm_f_show_admin_btn').checked
    };
    siteSettings = { ...siteSettings, ...patch };
    await dbPatch('settings', patch);
    applySettings();
    flash('success', t('footerSavedMsg'));
}

async function createAdminUser(e) {
    e.preventDefault();
    const role = document.getElementById('adm_role').value;
    const name = document.getElementById('adm_name').value.trim();
    const username = document.getElementById('adm_u').value.trim();
    const password = document.getElementById('adm_p').value;
    const key = username.toLowerCase().replace(/[^a-z0-9_-]/g, '_');
    const paths = { admin: 'users/admins', barber: 'users/barbers' };
    if (!paths[role]) return flash('error', 'Неверная роль.');

    if (await dbGet(`${paths[role]}/${key}`)) return flash('error', 'Логин уже занят.');
    const data = { id: key, username, password_plain: password, role };
    if (role === 'barber') {
        data.first_name = name || username;
        data.on_duty = true;
        data.is_busy = false;
        data.photos = [];
        data.services = [];
        data.time_slots = [];
    } else {
        data.name = name || username;
    }

    await dbSet(`${paths[role]}/${key}`, data);
    if (role === 'barber') {
        const clientUrl = getPublicPageUrl(`barber/${encodeURIComponent(key)}`);
        const barberUrl = getPublicPageUrl(`barber_edit/${encodeURIComponent(key)}`);
        window._lastCreatedBarberLinks = { username, clientUrl, barberUrl };
    }
    flash('success', `Аккаунт (${role}) «${username}» создан!`);
    renderAdminPanel();
}

initApp();
