<?php
require_once __DIR__ . '/firebase.php';
$user = require_role('barber');
$barberId = $user['id'];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';

    if ($action === 'save_profile') {
        $diplomasRaw = trim($_POST['diplomas'] ?? '');
        $diplomas = array_values(array_filter(array_map('trim', explode("\n", $diplomasRaw))));

        db()->update("users/barbers/{$barberId}", [
            'first_name'    => trim($_POST['first_name'] ?? ''),
            'last_name'     => trim($_POST['last_name'] ?? ''),
            'age'           => trim($_POST['age'] ?? ''),
            'experience'    => trim($_POST['experience'] ?? ''),
            'address'          => trim($_POST['address'] ?? ''),
            'telegram_chat_id' => trim($_POST['telegram_chat_id'] ?? ''),
            'lat'              => (float)($_POST['lat'] ?? 0),
            'lng'           => (float)($_POST['lng'] ?? 0),
            'on_duty'       => !empty($_POST['on_duty']),
            'is_busy'       => !empty($_POST['is_busy']),
            'hide_diplomas' => !empty($_POST['hide_diplomas']),
            'diplomas'      => $diplomas,
        ]);
        set_flash('success', 'Данные профиля обновлены.');
        redirect('barber_panel.php');
    }

    if ($action === 'add_service') {
        $name  = trim($_POST['service_name'] ?? '');
        $price = trim($_POST['service_price'] ?? '');
        if ($name && $price) {
            $services = db()->get("users/barbers/{$barberId}/services") ?: [];
            $services[] = ['name' => $name, 'price' => $price];
            db()->set("users/barbers/{$barberId}/services", array_values($services));
            set_flash('success', 'Услуга добавлена.');
        }
        redirect('barber_panel.php');
    }

    if ($action === 'delete_service') {
        $idx = (int)($_POST['index'] ?? -1);
        $services = db()->get("users/barbers/{$barberId}/services") ?: [];
        if (isset($services[$idx])) {
            unset($services[$idx]);
            db()->set("users/barbers/{$barberId}/services", array_values($services));
            set_flash('success', 'Услуга удалена.');
        }
        redirect('barber_panel.php');
    }

    if ($action === 'add_slot') {
        $slot = trim($_POST['slot'] ?? '');
        if ($slot) {
            $slots = db()->get("users/barbers/{$barberId}/time_slots") ?: [];
            if (!in_array($slot, $slots, true)) {
                $slots[] = $slot;
                db()->set("users/barbers/{$barberId}/time_slots", array_values($slots));
            }
            set_flash('success', 'Время добавлено.');
        }
        redirect('barber_panel.php');
    }

    if ($action === 'delete_slot') {
        $idx = (int)($_POST['index'] ?? -1);
        $slots = db()->get("users/barbers/{$barberId}/time_slots") ?: [];
        if (isset($slots[$idx])) {
            unset($slots[$idx]);
            db()->set("users/barbers/{$barberId}/time_slots", array_values($slots));
            set_flash('success', 'Время удалено.');
        }
        redirect('barber_panel.php');
    }
}

$barber = db()->get("users/barbers/{$barberId}") ?: [];
$services = $barber['services'] ?? [];
$slots = $barber['time_slots'] ?? [];
$allBookings = db()->get('bookings') ?: [];
$myBookings = array_filter($allBookings, fn($b) => ($b['barber_id'] ?? '') === $barberId);

require_once __DIR__ . '/includes/header.php';
?>

<h1>Кабинет барбера</h1>

<div class="grid-2">
    <div class="card">
        <h2>Личные данные и геолокация</h2>
        <form method="post">
            <input type="hidden" name="action" value="save_profile">
            <div class="form-group">
                <label>Имя</label>
                <input type="text" name="first_name" value="<?= h($barber['first_name'] ?? '') ?>">
            </div>
            <div class="form-group">
                <label>Фамилия</label>
                <input type="text" name="last_name" value="<?= h($barber['last_name'] ?? '') ?>">
            </div>
            <div class="grid-2">
                <div class="form-group">
                    <label>Возраст</label>
                    <input type="text" name="age" value="<?= h($barber['age'] ?? '') ?>">
                </div>
                <div class="form-group">
                    <label>Стаж</label>
                    <input type="text" name="experience" value="<?= h($barber['experience'] ?? '') ?>" placeholder="Напр. 3 года">
                </div>
            </div>
            <div class="form-group">
                <label>Адрес / ориентир</label>
                <input type="text" name="address" value="<?= h($barber['address'] ?? '') ?>">
            </div>
            <div class="form-group">
                <label>Telegram Chat ID (для уведомлений о записях, узнать можно в @userinfobot)</label>
                <input type="text" name="telegram_chat_id" value="<?= h($barber['telegram_chat_id'] ?? '') ?>" placeholder="Например: 123456789">
            </div>
            <div class="grid-2">
                <div class="form-group">
                    <label>Широта (Lat)</label>
                    <input type="text" name="lat" id="latInput" value="<?= h($barber['lat'] ?? '') ?>">
                </div>
                <div class="form-group">
                    <label>Долгота (Lng)</label>
                    <input type="text" name="lng" id="lngInput" value="<?= h($barber['lng'] ?? '') ?>">
                </div>
            </div>
            <button type="button" class="btn btn-sm btn-outline" style="margin-bottom:14px;" onclick="detectGeo()">
                Определить мою геолокацию
            </button>

            <div class="form-group">
                <label><input type="checkbox" name="on_duty" <?= !empty($barber['on_duty']) ? 'checked' : '' ?>> На работе</label>
                <label><input type="checkbox" name="is_busy" <?= !empty($barber['is_busy']) ? 'checked' : '' ?>> Сейчас занят</label>
                <label><input type="checkbox" name="hide_diplomas" <?= !empty($barber['hide_diplomas']) ? 'checked' : '' ?>> Скрыть блок дипломов (необязательно)</label>
            </div>

            <div class="form-group">
                <label>Дипломы / сертификаты (каждый с новой строки)</label>
                <textarea name="diplomas" rows="3"><?= h(implode("\n", $barber['diplomas'] ?? [])) ?></textarea>
            </div>
            <button type="submit" class="btn">Сохранить профиль</button>
        </form>
    </div>

    <div>
        <div class="card">
            <h2>Услуги и цены</h2>
            <form method="post" style="display:flex; gap:8px; margin-bottom:14px; flex-wrap:wrap;">
                <input type="hidden" name="action" value="add_service">
                <input type="text" name="service_name" placeholder="Название (напр. Детская стрижка)" style="flex:2;" required>
                <input type="text" name="service_price" placeholder="Цена (напр. 50 000)" style="flex:1;" required>
                <button type="submit" class="btn btn-sm">Добавить</button>
            </form>
            <?php foreach ($services as $i => $srv): ?>
                <div class="service-row">
                    <span><?= h($srv['name']) ?> — <strong><?= h($srv['price']) ?></strong></span>
                    <form method="post">
                        <input type="hidden" name="action" value="delete_service">
                        <input type="hidden" name="index" value="<?= $i ?>">
                        <button type="submit" class="btn btn-sm btn-danger">Удалить</button>
                    </form>
                </div>
            <?php endforeach; ?>
        </div>

        <div class="card">
            <h2>Время стрижки (слоты для записи)</h2>
            <form method="post" style="display:flex; gap:8px; margin-bottom:14px;">
                <input type="hidden" name="action" value="add_slot">
                <input type="text" name="slot" placeholder="Напр. 14:00 или 15:30" required>
                <button type="submit" class="btn btn-sm">Добавить</button>
            </form>
            <?php foreach ($slots as $i => $slot): ?>
                <div class="service-row">
                    <span><?= h($slot) ?></span>
                    <form method="post">
                        <input type="hidden" name="action" value="delete_slot">
                        <input type="hidden" name="index" value="<?= $i ?>">
                        <button type="submit" class="btn btn-sm btn-danger">Удалить</button>
                    </form>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</div>

<div class="card">
    <h2>Записи клиентов</h2>
    <?php if (empty($myBookings)): ?>
        <p class="muted">Пока нет записей.</p>
    <?php else: ?>
        <?php foreach (array_reverse($myBookings) as $b): ?>
            <div class="service-row">
                <div>
                    <strong><?= h($b['client_name']) ?></strong> (<?= h($b['client_phone']) ?>)
                    — <?= h($b['service_name']) ?> (<?= h($b['time_slot']) ?>)
                    <?php if (!empty($b['comment'])): ?>
                        <div class="muted">Комментарий: <?= h($b['comment']) ?></div>
                    <?php endif; ?>
                </div>
                <span class="badge badge-success"><?= h($b['created_at'] ?? '') ?></span>
            </div>
        <?php endforeach; ?>
    <?php endif; ?>
</div>

<script>
function detectGeo() {
    if (!navigator.geolocation) return alert('Геолокация не поддерживается браузером.');
    navigator.geolocation.getCurrentPosition(pos => {
        document.getElementById('latInput').value = pos.coords.latitude.toFixed(6);
        document.getElementById('lngInput').value = pos.coords.longitude.toFixed(6);
    }, () => alert('Не удалось получить геолокацию.'));
}
</script>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
