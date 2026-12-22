const DB_URL = 'https://b4rbersh0p-default-rtdb.firebaseio.com';

const THEMES = {
    default: 'Классический (Тёмный + Золото)',
    newyear: 'Новый год (Зима + Снег)',
    halloween: 'Хэллоуин (Тыква + Ночь)',
    spring: 'Весна / Навруз (Свежий)',
    vip: 'Премиум (Изумруд)',
};

let currentUser = JSON.parse(localStorage.getItem('barber_user') || 'null');
let siteSettings = { theme: 'default', site_title: 'BARBER PRO', banner_text: '' };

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

async function initApp() {
    document.getElementById('footerYear').textContent = new Date().getFullYear();

    // Ensure initial settings & default admin exist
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
    document.getElementById('navBrand').textContent = title;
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
        nav.innerHTML = `<a href="#home" class="btn btn-sm">Вход</a>`;
        return;
    }
    let links = `<span class="muted">${esc(currentUser.name || currentUser.username)} (${esc(currentUser.role)})</span>`;
    if (currentUser.role === 'client') {
        links += `<a href="#client" class="btn btn-sm btn-outline">Поиск барберов</a>`;
    } else if (currentUser.role === 'barber') {
        links += `<a href="#barber_panel" class="btn btn-sm btn-outline">Кабинет барбера</a>`;
        links += `<a href="#barber/${encodeURIComponent(currentUser.id)}" class="btn btn-sm btn-outline">Мой профиль</a>`;
    } else if (currentUser.role === 'establishment') {
        links += `<a href="#est_panel" class="btn btn-sm btn-outline">Кабинет заведения</a>`;
        links += `<a href="#est/${encodeURIComponent(currentUser.id)}" class="btn btn-sm btn-outline">Страница заведения</a>`;
    } else if (currentUser.role === 'admin') {
        links += `<a href="#admin" class="btn btn-sm btn-outline">Админ-панель</a>`;
    }
    links += `<button class="btn btn-sm btn-danger" onclick="logout()">Выйти</button>`;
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

// --- PAGE 2: LOGIN ---
function renderLogin() {
    document.getElementById('app').innerHTML = `
    <div class="card" style="max-width:680px; margin:20px auto;">
        <h1>Добро пожаловать</h1>
        <p class="muted" style="margin-bottom:18px;">Выберите, как вы хотите войти в систему:</p>
        <div class="tabs">
            <button type="button" class="tab-btn active" onclick="switchLoginTab('client', this)">Войти как клиент</button>
            <button type="button" class="tab-btn" onclick="switchLoginTab('barber', this)">Войти как барбер</button>
            <button type="button" class="tab-btn" onclick="switchLoginTab('establishment', this)">Войти как заведение</button>
            <button type="button" class="tab-btn" onclick="switchLoginTab('admin', this)">Войти как админ</button>
        </div>

        <div id="ltab-client" class="ltab">
            <div style="margin-bottom:20px; padding-bottom:16px; border-bottom:1px solid var(--border);">
                <h3>Быстрый вход</h3>
                <p class="muted" style="margin-bottom:10px;">Ищите барберов по нику или заведения без регистрации.</p>
                <button class="btn btn-outline" onclick="loginAnon()">Войти анонимно</button>
            </div>
            <div class="grid-2">
                <div>
                    <h3>Вход для клиента</h3>
                    <form onsubmit="handleLogin(event, 'client')">
                        <div class="form-group"><label>Логин</label><input type="text" id="l_client_u" required></div>
                        <div class="form-group"><label>Пароль</label><input type="password" id="l_client_p" required></div>
                        <button type="submit" class="btn">Войти</button>
                    </form>
                </div>
                <div>
                    <h3>Регистрация клиента</h3>
                    <form onsubmit="handleRegisterClient(event)">
                        <div class="form-group"><label>Ваше имя</label><input type="text" id="reg_name" required></div>
                        <div class="form-group"><label>Телефон</label><input type="tel" id="reg_phone" placeholder="+998..."></div>
                        <div class="form-group"><label>Логин</label><input type="text" id="reg_u" required></div>
                        <div class="form-group"><label>Пароль</label><input type="password" id="reg_p" required></div>
                        <button type="submit" class="btn">Зарегистрироваться</button>
                    </form>
                </div>
            </div>
        </div>

        <div id="ltab-barber" class="ltab" style="display:none;">
            <h3>Вход для парикмахера / барбера</h3>
            <form onsubmit="handleLogin(event, 'barber')">
                <div class="form-group"><label>Логин</label><input type="text" id="l_barber_u" required></div>
                <div class="form-group"><label>Пароль</label><input type="password" id="l_barber_p" required></div>
                <button type="submit" class="btn">Войти как барбер</button>
            </form>
        </div>

        <div id="ltab-establishment" class="ltab" style="display:none;">
            <h3>Вход для заведения</h3>
            <form onsubmit="handleLogin(event, 'establishment')">
                <div class="form-group"><label>Логин</label><input type="text" id="l_establishment_u" required></div>
                <div class="form-group"><label>Пароль</label><input type="password" id="l_establishment_p" required></div>
                <button type="submit" class="btn">Войти как заведение</button>
            </form>
        </div>

        <div id="ltab-admin" class="ltab" style="display:none;">
            <h3>Вход для администратора</h3>
            <form onsubmit="handleLogin(event, 'admin')">
                <div class="form-group"><label>Логин</label><input type="text" id="l_admin_u" required></div>
                <div class="form-group"><label>Пароль</label><input type="password" id="l_admin_p" required></div>
                <button type="submit" class="btn">Войти как админ</button>
            </form>
        </div>
    </div>`;
}

function switchLoginTab(role, btn) {
    document.querySelectorAll('.ltab').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(`ltab-${role}`).style.display = 'block';
    btn.classList.add('active');
}

function loginAnon() {
    saveUser({ id: 'anon_' + Date.now(), username: 'Гость', name: 'Анонимный клиент', role: 'client', anonymous: true });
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

// --- PAGE 5: CLIENT ---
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
                    <h3>${esc((b.first_name || '') + ' ' + (b.last_name || '') || b.username)}</h3>
                    <p class="muted">Локация: ${esc(b.address || 'Не указана')}</p>
                    <a href="#barber/${encodeURIComponent(b.id)}" class="btn btn-sm" style="margin-top:10px;">Открыть профиль</a>
                </div>
            `).join('');

        recentHtml = `
        <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                <div><h2>Найти барбера поблизости</h2><p class="muted">Покажем 5 самых близких к вам барберов.</p></div>
                <button type="button" class="btn" onclick="findNearestBarbers()">Найти барбера поблизости</button>
            </div>
            <div id="nearestResults" class="grid" style="margin-top:16px; display:none;"></div>
        </div>
        <div class="card">
            <h2>Ваши последние барберы</h2>
            ${recentCards ? `<div class="grid">${recentCards}</div>` : `<p class="muted">Вы ещё не записывались к барберам.</p>`}
        </div>`;
    }

    window._allBarbersCache = barbers;
    window._allEstsCache = ests;

    document.getElementById('app').innerHTML = `
        <h1>Личный кабинет клиента</h1>
        ${recentHtml}
        <div class="card">
            <h2>Поиск барберов и заведений</h2>
            <div style="display:flex; gap:10px; margin-bottom:18px;">
                <input type="text" id="searchQuery" placeholder="Введите ник барбера или название заведения..." oninput="filterClientSearch()">
            </div>
            <h3>Барберы</h3>
            <div id="barbersList" class="grid" style="margin-bottom:20px;"></div>
            <h3>Заведения</h3>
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
                <h3>${esc((b.first_name || '') + ' ' + (b.last_name || '') || b.username)}</h3>
                <p class="muted">@${esc(b.username || b.id)}</p>
                <p class="muted">${esc(b.address || 'Локация не указана')}</p>
                <a href="#barber/${encodeURIComponent(b.id)}" class="btn btn-sm" style="margin-top:10px;">Записаться</a>
            </div>`).join('')
        : `<p class="muted">Барберы не найдены.</p>`;

    document.getElementById('estsList').innerHTML = ests.length
        ? ests.map(e => `
            <div class="card" style="margin:0;">
                <h3>${esc(e.name || e.username)}</h3>
                <p class="muted">${esc(e.address || 'Адрес не указан')}</p>
                <a href="#est/${encodeURIComponent(e.id)}" class="btn btn-sm btn-outline" style="margin-top:10px;">Открыть заведение</a>
            </div>`).join('')
        : `<p class="muted">Заведения не найдены.</p>`;
}

function haversine(lat1, lon1, lat2, lon2) {
    const R = 6371, dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearestBarbers() {
    if (!navigator.geolocation) return alert('Геолокация не поддерживается.');
    navigator.geolocation.getCurrentPosition(pos => {
        const uLat = pos.coords.latitude, uLng = pos.coords.longitude;
        const sorted = (window._allBarbersCache || [])
            .filter(b => b.lat && b.lng)
            .map(b => ({ ...b, dist: haversine(uLat, uLng, Number(b.lat), Number(b.lng)) }))
            .sort((a, b) => a.dist - b.dist)
            .slice(0, 5);

        const box = document.getElementById('nearestResults');
        box.style.display = 'grid';
        box.innerHTML = sorted.length
            ? sorted.map(b => `
                <div class="card" style="margin:0;">
                    <h3>${esc((b.first_name || '') + ' ' + (b.last_name || '') || b.username)}</h3>
                    <p class="muted">${esc(b.address || 'Локация не указана')}</p>
                    <p style="color:var(--accent); font-weight:600;">~ ${b.dist.toFixed(1)} км</p>
                    <a href="#barber/${encodeURIComponent(b.id)}" class="btn btn-sm" style="margin-top:8px;">Открыть профиль</a>
                </div>`).join('')
            : `<p class="muted">Нет барберов с указанной геолокацией.</p>`;
    }, () => alert('Разрешите доступ к геолокации.'));
}

// --- PAGE 1: BARBER PUBLIC PROFILE ---
async function renderBarberProfile(barberId) {
    const b = await dbGet(`users/barbers/${barberId}`);
    if (!b) return flash('error', 'Барбер не найден.');

    window._currentBarberSlots = b.time_slots || [];
    const fullName = ((b.first_name || '') + ' ' + (b.last_name || '')).trim() || b.username;
    const diplomasHtml = (!b.hide_diplomas && (b.diplomas || []).length)
        ? `<div class="card"><h2>Дипломы и сертификаты</h2><ul style="padding-left:20px;">${b.diplomas.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>`
        : '';

    const servicesHtml = (b.services || []).length
        ? b.services.map(s => `
            <div class="service-row">
                <div><strong>${esc(s.name)}</strong></div>
                <div style="display:flex; align-items:center; gap:14px;">
                    <span style="color:var(--accent); font-weight:700;">${esc(s.price)}</span>
                    <button class="btn btn-sm" onclick="openBookingModal('${esc(barberId)}', '${esc(s.name)}', '${esc(s.price)}')">Записаться</button>
                </div>
            </div>`).join('')
        : `<p class="muted">Барбер пока не добавил услуги.</p>`;

    document.getElementById('app').innerHTML = `
        <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
                <div><h1>${esc(fullName)}</h1><p class="muted">@${esc(b.username || barberId)}</p></div>
                <div>
                    ${b.on_duty ? '<span class="badge badge-success">На работе</span>' : '<span class="badge badge-danger">Не на работе</span>'}
                    ${b.is_busy ? '<span class="badge badge-warning">Занят</span>' : '<span class="badge badge-success">Свободен</span>'}
                </div>
            </div>
            <div class="grid-2" style="margin-top:16px;">
                <div><p><strong>Возраст:</strong> ${esc(b.age || 'Не указан')}</p><p><strong>Стаж:</strong> ${esc(b.experience || 'Не указан')}</p></div>
                <div><p><strong>Локация:</strong> ${esc(b.address || 'Не указана')}</p></div>
            </div>
        </div>
        ${diplomasHtml}
        <div class="card"><h2>Услуги и цены</h2>${servicesHtml}</div>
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
        select.innerHTML = `<option value="">-- Выберите время --</option>` + slots.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join('');
        document.getElementById('bookSubmitBtn').style.display = 'inline-flex';
    } else {
        select.innerHTML = `<option value="">Барбер ещё не добавил время</option>`;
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

// --- PAGE 4: BARBER PANEL ---
async function renderBarberPanel() {
    if (!currentUser || currentUser.role !== 'barber') return navigate('home');
    const bid = currentUser.id;
    const [b, allBookings] = await Promise.all([dbGet(`users/barbers/${bid}`), dbGet('bookings')]);
    const barber = b || {};
    const services = barber.services || [];
    const slots = barber.time_slots || [];
    const myBookings = Object.values(allBookings || {}).filter(x => x.barber_id === bid).reverse();

    document.getElementById('app').innerHTML = `
        <h1>Кабинет барбера</h1>
        <div class="grid-2">
            <div class="card">
                <h2>Личные данные и геолокация</h2>
                <form onsubmit="saveBarberProfile(event)">
                    <div class="form-group"><label>Имя</label><input type="text" id="bp_fn" value="${esc(barber.first_name || '')}"></div>
                    <div class="form-group"><label>Фамилия</label><input type="text" id="bp_ln" value="${esc(barber.last_name || '')}"></div>
                    <div class="grid-2">
                        <div class="form-group"><label>Возраст</label><input type="text" id="bp_age" value="${esc(barber.age || '')}"></div>
                        <div class="form-group"><label>Стаж</label><input type="text" id="bp_exp" value="${esc(barber.experience || '')}"></div>
                    </div>
                    <div class="form-group"><label>Адрес / ориентир</label><input type="text" id="bp_addr" value="${esc(barber.address || '')}"></div>
                    <div class="grid-2">
                        <div class="form-group"><label>Широта (Lat)</label><input type="text" id="bp_lat" value="${esc(barber.lat || '')}"></div>
                        <div class="form-group"><label>Долгота (Lng)</label><input type="text" id="bp_lng" value="${esc(barber.lng || '')}"></div>
                    </div>
                    <button type="button" class="btn btn-sm btn-outline" style="margin-bottom:14px;" onclick="detectBarberGeo()">Определить мою геолокацию</button>
                    <div class="form-group">
                        <label><input type="checkbox" id="bp_duty" ${barber.on_duty ? 'checked' : ''}> На работе</label>
                        <label><input type="checkbox" id="bp_busy" ${barber.is_busy ? 'checked' : ''}> Сейчас занят</label>
                        <label><input type="checkbox" id="bp_hidedip" ${barber.hide_diplomas ? 'checked' : ''}> Скрыть блок дипломов (необязательно)</label>
                    </div>
                    <div class="form-group"><label>Дипломы (каждый с новой строки)</label><textarea id="bp_dip" rows="3">${esc((barber.diplomas || []).join('\n'))}</textarea></div>
                    <button type="submit" class="btn">Сохранить профиль</button>
                </form>
            </div>
            <div>
                <div class="card">
                    <h2>Услуги и цены</h2>
                    <form onsubmit="addBarberService(event)" style="display:flex; gap:8px; margin-bottom:14px; flex-wrap:wrap;">
                        <input type="text" id="srv_name" placeholder="Название (напр. Детская стрижка)" style="flex:2;" required>
                        <input type="text" id="srv_price" placeholder="Цена" style="flex:1;" required>
                        <button type="submit" class="btn btn-sm">Добавить</button>
                    </form>
                    ${services.map((s, i) => `<div class="service-row"><span>${esc(s.name)} — <strong>${esc(s.price)}</strong></span><button class="btn btn-sm btn-danger" onclick="delBarberService(${i})">Удалить</button></div>`).join('')}
                </div>
                <div class="card">
                    <h2>Время стрижки (слоты)</h2>
                    <form onsubmit="addBarberSlot(event)" style="display:flex; gap:8px; margin-bottom:14px;">
                        <input type="text" id="slot_val" placeholder="Напр. 14:00" required>
                        <button type="submit" class="btn btn-sm">Добавить</button>
                    </form>
                    ${slots.map((s, i) => `<div class="service-row"><span>${esc(s)}</span><button class="btn btn-sm btn-danger" onclick="delBarberSlot(${i})">Удалить</button></div>`).join('')}
                </div>
            </div>
        </div>
        <div class="card">
            <h2>Записи клиентов</h2>
            ${myBookings.length ? myBookings.map(bk => `
                <div class="service-row">
                    <div><strong>${esc(bk.client_name)}</strong> (${esc(bk.client_phone)}) — ${esc(bk.service_name)} (${esc(bk.time_slot)})
                    ${bk.comment ? `<div class="muted">Комментарий: ${esc(bk.comment)}</div>` : ''}</div>
                    <span class="badge badge-success">${esc(bk.created_at || '')}</span>
                </div>`).join('') : '<p class="muted">Пока нет записей.</p>'}
        </div>
    `;
}

function detectBarberGeo() {
    if (!navigator.geolocation) return alert('Геолокация не поддерживается.');
    navigator.geolocation.getCurrentPosition(pos => {
        document.getElementById('bp_lat').value = pos.coords.latitude.toFixed(6);
        document.getElementById('bp_lng').value = pos.coords.longitude.toFixed(6);
    }, () => alert('Не удалось получить геолокацию.'));
}

async function saveBarberProfile(e) {
    e.preventDefault();
    const diplomas = document.getElementById('bp_dip').value.split('\n').map(s => s.trim()).filter(Boolean);
    await dbPatch(`users/barbers/${currentUser.id}`, {
        first_name: document.getElementById('bp_fn').value.trim(),
        last_name: document.getElementById('bp_ln').value.trim(),
        age: document.getElementById('bp_age').value.trim(),
        experience: document.getElementById('bp_exp').value.trim(),
        address: document.getElementById('bp_addr').value.trim(),
        lat: parseFloat(document.getElementById('bp_lat').value) || 0,
        lng: parseFloat(document.getElementById('bp_lng').value) || 0,
        on_duty: document.getElementById('bp_duty').checked,
        is_busy: document.getElementById('bp_busy').checked,
        hide_diplomas: document.getElementById('bp_hidedip').checked,
        diplomas
    });
    flash('success', 'Профиль обновлён.');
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

// --- PAGE 6: ESTABLISHMENT ---
async function renderEstablishmentPublic(estId) {
    const [est, allBarbers] = await Promise.all([dbGet(`users/establishments/${estId}`), dbGet('users/barbers')]);
    if (!est) return flash('error', 'Заведение не найдено.');

    const photosHtml = (est.photos || []).length
        ? `<div class="card"><h2>Фотографии</h2><div class="photo-grid">${est.photos.map(u => `<img src="${esc(u)}">`).join('')}</div></div>` : '';

    const barberCards = (est.barbers || []).map(bid => {
        const b = (allBarbers || {})[bid];
        if (!b) return '';
        return `
        <div class="card" style="margin:0;">
            <h3>${esc((b.first_name || '') + ' ' + (b.last_name || '') || b.username)}</h3>
            <div style="margin:8px 0;">
                ${b.on_duty ? '<span class="badge badge-success">На работе</span>' : '<span class="badge badge-danger">Не на работе</span>'}
                ${b.is_busy ? '<span class="badge badge-warning">Занят</span>' : '<span class="badge badge-success">Свободен</span>'}
            </div>
            <a href="#barber/${encodeURIComponent(bid)}" class="btn btn-sm" style="margin-top:8px;">Перейти к барберу</a>
        </div>`;
    }).join('');

    document.getElementById('app').innerHTML = `
        <div class="card">
            <h1>${esc(est.name || est.username)}</h1>
            <p class="muted">${esc(est.address || 'Адрес не указан')}</p>
            ${est.description ? `<p style="margin-top:10px;">${esc(est.description)}</p>` : ''}
        </div>
        ${photosHtml}
        <div class="card"><h2>Барберы заведения</h2>${barberCards ? `<div class="grid">${barberCards}</div>` : '<p class="muted">Нет барберов.</p>'}</div>
    `;
}

async function renderEstablishmentPanel() {
    if (!currentUser || currentUser.role !== 'establishment') return navigate('home');
    const [est, allBarbers] = await Promise.all([dbGet(`users/establishments/${currentUser.id}`), dbGet('users/barbers')]);
    const e = est || {};
    const estBarbers = e.barbers || [];

    document.getElementById('app').innerHTML = `
        <h1>Кабинет заведения</h1>
        <div class="grid-2">
            <div class="card">
                <h2>Данные и фото заведения</h2>
                <form onsubmit="saveEstPanel(event)">
                    <div class="form-group"><label>Название</label><input type="text" id="ep_name" value="${esc(e.name || '')}" required></div>
                    <div class="form-group"><label>Адрес</label><input type="text" id="ep_addr" value="${esc(e.address || '')}"></div>
                    <div class="form-group"><label>Описание</label><textarea id="ep_desc" rows="2">${esc(e.description || '')}</textarea></div>
                    <div class="form-group"><label>Максимум барберов</label><input type="number" id="ep_max" min="1" value="${esc(e.max_barbers || 5)}"></div>
                    <div class="form-group"><label>Ссылки на фото (каждая с новой строки)</label><textarea id="ep_photos" rows="3">${esc((e.photos || []).join('\n'))}</textarea></div>
                    <button type="submit" class="btn">Сохранить</button>
                </form>
            </div>
            <div class="card">
                <h2>Барберы заведения (${estBarbers.length} / ${esc(e.max_barbers || 5)})</h2>
                <form onsubmit="addEstBarber(event)" style="display:flex; gap:8px; margin-bottom:16px;">
                    <select id="ep_bid" required>
                        <option value="">-- Выберите барбера --</option>
                        ${Object.entries(allBarbers || {}).map(([bid, b]) => `<option value="${esc(bid)}">${esc((b.first_name || '') + ' ' + (b.last_name || '') || b.username)} (@${esc(b.username)})</option>`).join('')}
                    </select>
                    <button type="submit" class="btn btn-sm">Добавить</button>
                </form>
                ${estBarbers.map(bid => {
                    const b = (allBarbers || {})[bid];
                    return b ? `<div class="service-row"><span>${esc((b.first_name || '') + ' ' + (b.last_name || '') || b.username)}</span><button class="btn btn-sm btn-danger" onclick="remEstBarber('${esc(bid)}')">Убрать</button></div>` : '';
                }).join('')}
            </div>
        </div>
    `;
}

async function saveEstPanel(e) {
    e.preventDefault();
    const photos = document.getElementById('ep_photos').value.split('\n').map(s => s.trim()).filter(Boolean);
    await dbPatch(`users/establishments/${currentUser.id}`, {
        name: document.getElementById('ep_name').value.trim(),
        address: document.getElementById('ep_addr').value.trim(),
        description: document.getElementById('ep_desc').value.trim(),
        max_barbers: Math.max(1, parseInt(document.getElementById('ep_max').value, 10) || 5),
        photos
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

// --- PAGE 3: ADMIN ---
async function renderAdminPanel() {
    if (!currentUser || currentUser.role !== 'admin') return navigate('home');
    const [admins, barbers, ests] = await Promise.all([dbGet('users/admins'), dbGet('users/barbers'), dbGet('users/establishments')]);

    document.getElementById('app').innerHTML = `
        <h1>Панель администратора</h1>
        <div class="grid-2">
            <div class="card">
                <h2>Дизайн и праздничные темы</h2>
                <form onsubmit="saveAdminTheme(event)">
                    <div class="form-group">
                        <label>Тема оформления</label>
                        <select id="adm_theme">
                            ${Object.entries(THEMES).map(([k, v]) => `<option value="${k}" ${siteSettings.theme === k ? 'selected' : ''}>${v}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group"><label>Название сайта</label><input type="text" id="adm_title" value="${esc(siteSettings.site_title || 'BARBER PRO')}"></div>
                    <div class="form-group"><label>Праздничный баннер</label><input type="text" id="adm_banner" value="${esc(siteSettings.banner_text || '')}"></div>
                    <button type="submit" class="btn">Применить дизайн</button>
                </form>
            </div>
            <div class="card">
                <h2>Регистрация админов, барберов и заведений</h2>
                <form onsubmit="createAdminUser(event)">
                    <div class="form-group">
                        <label>Роль</label>
                        <select id="adm_role">
                            <option value="barber">Барбер (парикмахер)</option>
                            <option value="establishment">Заведение</option>
                            <option value="admin">Администратор</option>
                        </select>
                    </div>
                    <div class="form-group"><label>Имя / Название</label><input type="text" id="adm_name"></div>
                    <div class="form-group"><label>Логин</label><input type="text" id="adm_u" required></div>
                    <div class="form-group"><label>Пароль</label><input type="password" id="adm_p" required></div>
                    <button type="submit" class="btn">Создать аккаунт</button>
                </form>
            </div>
        </div>
        <div class="card">
            <h2>Статистика</h2>
            <p>Администраторов: <strong>${Object.keys(admins || {}).length}</strong> | Барберов: <strong>${Object.keys(barbers || {}).length}</strong> | Заведений: <strong>${Object.keys(ests || {}).length}</strong></p>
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
