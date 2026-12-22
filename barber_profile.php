<?php
require_once __DIR__ . '/firebase.php';
require_once __DIR__ . '/telegram.php';
$user = current_user();

$barberId = $_GET['id'] ?? '';
if (!$barberId) {
    set_flash('error', 'Барбер не найден.');
    redirect('client.php');
}

$barber = db()->get("users/barbers/{$barberId}");
if (!$barber) {
    set_flash('error', 'Профиль барбера не найден.');
    redirect('client.php');
}

// Handle booking submission
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'book') {
    $serviceName = trim($_POST['service_name'] ?? '');
    $servicePrice = trim($_POST['service_price'] ?? '');
    $clientName  = trim($_POST['client_name'] ?? '');
    $clientPhone = trim($_POST['client_phone'] ?? '');
    $timeSlot    = trim($_POST['time_slot'] ?? '');
    $comment     = trim($_POST['comment'] ?? '');

    if (!$clientName || !$clientPhone || !$timeSlot) {
        set_flash('error', 'Пожалуйста, заполните имя, номер телефона и выберите время.');
        redirect("barber_profile.php?id=" . urlencode($barberId));
    }

    $booking = [
        'barber_id'     => $barberId,
        'barber_name'   => trim(($barber['first_name'] ?? '') . ' ' . ($barber['last_name'] ?? $barber['username'])),
        'client_id'     => $user['id'] ?? 'guest',
        'client_name'   => $clientName,
        'client_phone'  => $clientPhone,
        'service_name'  => $serviceName,
        'service_price' => $servicePrice,
        'time_slot'     => $timeSlot,
        'comment'       => $comment,
        'status'        => 'new',
        'created_at'    => date('Y-m-d H:i:s'),
    ];

    db()->push('bookings', $booking);
    notify_barber_booking($barber, $booking);

    // Save to recent barbers for registered client
    if ($user && ($user['role'] ?? '') === 'client' && empty($user['anonymous'])) {
        $recent = db()->get("users/clients/{$user['id']}/recent_barbers") ?: [];
        if (!in_array($barberId, $recent, true)) {
            array_unshift($recent, $barberId);
            $recent = array_slice($recent, 0, 5);
            db()->set("users/clients/{$user['id']}/recent_barbers", $recent);
        }
    }

    set_flash('success', "Вы успешно записались на «{$serviceName}» в {$timeSlot}!");
    redirect("barber_profile.php?id=" . urlencode($barberId));
}

$fullName = trim(($barber['first_name'] ?? '') . ' ' . ($barber['last_name'] ?? '')) ?: ($barber['username'] ?? 'Барбер');
$hideDiplomas = !empty($barber['hide_diplomas']);
$diplomas = $barber['diplomas'] ?? [];
$services = $barber['services'] ?? [];
$timeSlots = $barber['time_slots'] ?? [];

require_once __DIR__ . '/includes/header.php';
?>

<div class="card">
    <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
        <div>
            <h1><?= h($fullName) ?></h1>
            <p class="muted">@<?= h($barber['username'] ?? $barberId) ?></p>
        </div>
        <div>
            <?php if (!empty($barber['on_duty'])): ?>
                <span class="badge badge-success">На работе</span>
            <?php else: ?>
                <span class="badge badge-danger">Не на работе</span>
            <?php endif; ?>
            <?php if (!empty($barber['is_busy'])): ?>
                <span class="badge badge-warning">Занят</span>
            <?php else: ?>
                <span class="badge badge-success">Свободен</span>
            <?php endif; ?>
        </div>
    </div>

    <div class="grid-2" style="margin-top:16px;">
        <div>
            <p><strong>Возраст:</strong> <?= h($barber['age'] ?? 'Не указан') ?></p>
            <p><strong>Стаж:</strong> <?= h($barber['experience'] ?? 'Не указан') ?></p>
        </div>
        <div>
            <p><strong>Локация:</strong> <?= h($barber['address'] ?? 'Не указана') ?></p>
        </div>
    </div>
</div>

<?php if (!$hideDiplomas && !empty($diplomas)): ?>
<div class="card">
    <h2>Дипломы и сертификаты</h2>
    <ul style="padding-left:20px;">
        <?php foreach ($diplomas as $dip): ?>
            <li><?= h($dip) ?></li>
        <?php endforeach; ?>
    </ul>
</div>
<?php endif; ?>

<div class="card">
    <h2>Услуги и цены</h2>
    <?php if (empty($services)): ?>
        <p class="muted">Барбер пока не добавил услуги.</p>
    <?php else: ?>
        <?php foreach ($services as $srv): ?>
            <div class="service-row">
                <div>
                    <strong><?= h($srv['name'] ?? '') ?></strong>
                </div>
                <div style="display:flex; align-items:center; gap:14px;">
                    <span style="color:var(--accent); font-weight:700;"><?= h($srv['price'] ?? '') ?></span>
                    <button type="button" class="btn btn-sm"
                        onclick="openBookingModal('<?= h(addslashes($srv['name'] ?? '')) ?>', '<?= h(addslashes($srv['price'] ?? '')) ?>')">
                        Записаться
                    </button>
                </div>
            </div>
        <?php endforeach; ?>
    <?php endif; ?>
</div>

<!-- Booking Modal -->
<div id="bookingModal" class="modal-backdrop">
    <div class="modal">
        <h2>Запись к барберу</h2>
        <p class="muted" id="modalServiceLabel" style="margin-bottom:14px;"></p>
        <form method="post">
            <input type="hidden" name="action" value="book">
            <input type="hidden" name="service_name" id="modalServiceName">
            <input type="hidden" name="service_price" id="modalServicePrice">

            <div class="form-group">
                <label>Ваше имя</label>
                <input type="text" name="client_name" value="<?= h($user['name'] ?? '') ?>" required>
            </div>
            <div class="form-group">
                <label>Номер телефона</label>
                <input type="tel" name="client_phone" value="<?= h($user['phone'] ?? '') ?>" placeholder="+998..." required>
            </div>
            <div class="form-group">
                <label>Время стрижки (выбрано барбером)</label>
                <?php if (empty($timeSlots)): ?>
                    <p class="muted">Барбер ещё не добавил свободное время.</p>
                <?php else: ?>
                    <select name="time_slot" required>
                        <option value="">-- Выберите время --</option>
                        <?php foreach ($timeSlots as $slot): ?>
                            <option value="<?= h($slot) ?>"><?= h($slot) ?></option>
                        <?php endforeach; ?>
                    </select>
                <?php endif; ?>
            </div>
            <div class="form-group">
                <label>Комментарий (необязательно)</label>
                <textarea name="comment" rows="2" placeholder="Например: я могу немного опоздать"></textarea>
            </div>
            <div style="display:flex; gap:10px; justify-content:flex-end;">
                <button type="button" class="btn btn-outline" onclick="closeBookingModal()">Отмена</button>
                <?php if (!empty($timeSlots)): ?>
                    <button type="submit" class="btn">Подтвердить запись</button>
                <?php endif; ?>
            </div>
        </form>
    </div>
</div>

<script>
function openBookingModal(name, price) {
    document.getElementById('modalServiceName').value = name;
    document.getElementById('modalServicePrice').value = price;
    document.getElementById('modalServiceLabel').textContent = name + ' — ' + price;
    document.getElementById('bookingModal').classList.add('open');
}
function closeBookingModal() {
    document.getElementById('bookingModal').classList.remove('open');
}
</script>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
