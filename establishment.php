<?php
require_once __DIR__ . '/firebase.php';

$estId = $_GET['id'] ?? '';
if (!$estId) {
    set_flash('error', 'Заведение не найдено.');
    redirect('client.php');
}

$est = db()->get("users/establishments/{$estId}");
if (!$est) {
    set_flash('error', 'Заведение не найдено.');
    redirect('client.php');
}

$allBarbers = db()->get('users/barbers') ?: [];
$estBarberIds = $est['barbers'] ?? [];
$photos = $est['photos'] ?? [];

require_once __DIR__ . '/includes/header.php';
?>

<div class="card">
    <h1><?= h($est['name'] ?? $est['username']) ?></h1>
    <p class="muted"><?= h($est['address'] ?? 'Адрес не указан') ?></p>
    <?php if (!empty($est['description'])): ?>
        <p style="margin-top:10px;"><?= h($est['description']) ?></p>
    <?php endif; ?>
</div>

<?php if (!empty($photos)): ?>
<div class="card">
    <h2>Фотографии заведения</h2>
    <div class="photo-grid">
        <?php foreach ($photos as $url): ?>
            <img src="<?= h($url) ?>" alt="Фото заведения">
        <?php endforeach; ?>
    </div>
</div>
<?php endif; ?>

<div class="card">
    <h2>Барберы заведения</h2>
    <?php if (empty($estBarberIds)): ?>
        <p class="muted">В этом заведении пока нет барберов.</p>
    <?php else: ?>
        <div class="grid">
            <?php foreach ($estBarberIds as $bid): if (!isset($allBarbers[$bid])) continue; $b = $allBarbers[$bid]; ?>
                <div class="card" style="margin:0;">
                    <h3><?= h(trim(($b['first_name'] ?? '') . ' ' . ($b['last_name'] ?? '')) ?: $b['username']) ?></h3>
                    <div style="margin: 8px 0;">
                        <?php if (!empty($b['on_duty'])): ?>
                            <span class="badge badge-success">На работе</span>
                        <?php else: ?>
                            <span class="badge badge-danger">Не на работе</span>
                        <?php endif; ?>
                        <?php if (!empty($b['is_busy'])): ?>
                            <span class="badge badge-warning">Занят</span>
                        <?php else: ?>
                            <span class="badge badge-success">Свободен</span>
                        <?php endif; ?>
                    </div>
                    <a href="barber_profile.php?id=<?= urlencode($bid) ?>" class="btn btn-sm" style="margin-top:8px;">Перейти к барберу</a>
                </div>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
