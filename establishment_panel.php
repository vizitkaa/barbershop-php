<?php
require_once __DIR__ . '/firebase.php';
$user = require_role('establishment');
$estId = $user['id'];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';

    if ($action === 'save_est') {
        $photosRaw = trim($_POST['photos'] ?? '');
        $photos = array_values(array_filter(array_map('trim', explode("\n", $photosRaw))));

        db()->update("users/establishments/{$estId}", [
            'name'        => trim($_POST['name'] ?? ''),
            'address'     => trim($_POST['address'] ?? ''),
            'description' => trim($_POST['description'] ?? ''),
            'max_barbers' => max(1, (int)($_POST['max_barbers'] ?? 5)),
            'photos'      => $photos,
        ]);
        set_flash('success', 'Данные заведения обновлены.');
        redirect('establishment_panel.php');
    }

    if ($action === 'add_barber') {
        $barberId = trim($_POST['barber_id'] ?? '');
        $est = db()->get("users/establishments/{$estId}") ?: [];
        $current = $est['barbers'] ?? [];
        $max = (int)($est['max_barbers'] ?? 5);

        if (count($current) >= $max) {
            set_flash('error', "Достигнут лимит барберов ({$max}). Увеличьте лимит в настройках.");
        } elseif ($barberId && !in_array($barberId, $current, true)) {
            $current[] = $barberId;
            db()->set("users/establishments/{$estId}/barbers", array_values($current));
            set_flash('success', 'Барбер добавлен в заведение.');
        }
        redirect('establishment_panel.php');
    }

    if ($action === 'remove_barber') {
        $barberId = trim($_POST['barber_id'] ?? '');
        $current = db()->get("users/establishments/{$estId}/barbers") ?: [];
        $current = array_values(array_filter($current, fn($id) => $id !== $barberId));
        db()->set("users/establishments/{$estId}/barbers", $current);
        set_flash('success', 'Барбер убран из заведения.');
        redirect('establishment_panel.php');
    }
}

$est = db()->get("users/establishments/{$estId}") ?: [];
$allBarbers = db()->get('users/barbers') ?: [];
$estBarbers = $est['barbers'] ?? [];

require_once __DIR__ . '/includes/header.php';
?>

<h1>Кабинет заведения</h1>

<div class="grid-2">
    <div class="card">
        <h2>Данные и фото заведения</h2>
        <form method="post">
            <input type="hidden" name="action" value="save_est">
            <div class="form-group">
                <label>Название заведения</label>
                <input type="text" name="name" value="<?= h($est['name'] ?? '') ?>" required>
            </div>
            <div class="form-group">
                <label>Адрес</label>
                <input type="text" name="address" value="<?= h($est['address'] ?? '') ?>">
            </div>
            <div class="form-group">
                <label>Описание</label>
                <textarea name="description" rows="2"><?= h($est['description'] ?? '') ?></textarea>
            </div>
            <div class="form-group">
                <label>Максимум барберов в заведении</label>
                <input type="number" name="max_barbers" min="1" value="<?= h($est['max_barbers'] ?? 5) ?>">
            </div>
            <div class="form-group">
                <label>Ссылки на фото (каждая с новой строки)</label>
                <textarea name="photos" rows="3" placeholder="https://..."><?= h(implode("\n", $est['photos'] ?? [])) ?></textarea>
            </div>
            <button type="submit" class="btn">Сохранить</button>
        </form>
    </div>

    <div class="card">
        <h2>Барберы заведения (<?= count($estBarbers) ?> / <?= h($est['max_barbers'] ?? 5) ?>)</h2>
        <form method="post" style="display:flex; gap:8px; margin-bottom:16px;">
            <input type="hidden" name="action" value="add_barber">
            <select name="barber_id" required>
                <option value="">-- Выберите барбера --</option>
                <?php foreach ($allBarbers as $bid => $b): ?>
                    <option value="<?= h($bid) ?>">
                        <?= h(trim(($b['first_name'] ?? '') . ' ' . ($b['last_name'] ?? '')) ?: $b['username']) ?> (@<?= h($b['username'] ?? $bid) ?>)
                    </option>
                <?php endforeach; ?>
            </select>
            <button type="submit" class="btn btn-sm">Добавить</button>
        </form>

        <?php if (empty($estBarbers)): ?>
            <p class="muted">Нет привязанных барберов.</p>
        <?php else: ?>
            <?php foreach ($estBarbers as $bid): if (!isset($allBarbers[$bid])) continue; $b = $allBarbers[$bid]; ?>
                <div class="service-row">
                    <span><?= h(trim(($b['first_name'] ?? '') . ' ' . ($b['last_name'] ?? '')) ?: $b['username']) ?></span>
                    <form method="post">
                        <input type="hidden" name="action" value="remove_barber">
                        <input type="hidden" name="barber_id" value="<?= h($bid) ?>">
                        <button type="submit" class="btn btn-sm btn-danger">Убрать</button>
                    </form>
                </div>
            <?php endforeach; ?>
        <?php endif; ?>
    </div>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
