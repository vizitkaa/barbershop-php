<?php
require_once __DIR__ . '/firebase.php';
$user = require_role('client');
$isAnon = !empty($user['anonymous']);

$barbers = db()->get('users/barbers') ?: [];
$establishments = db()->get('users/establishments') ?: [];

$query = trim($_GET['q'] ?? '');
$filteredBarbers = [];
$filteredEsts = [];

foreach ($barbers as $id => $b) {
    $b['id'] = $id;
    $name = trim(($b['first_name'] ?? '') . ' ' . ($b['last_name'] ?? '') . ' ' . ($b['username'] ?? ''));
    if ($query === '' || stripos($name, $query) !== false) {
        $filteredBarbers[$id] = $b;
    }
}

foreach ($establishments as $id => $e) {
    $e['id'] = $id;
    $name = $e['name'] ?? $e['username'] ?? '';
    if ($query === '' || stripos($name, $query) !== false) {
        $filteredEsts[$id] = $e;
    }
}

$recentIds = [];
if (!$isAnon) {
    $recentIds = db()->get("users/clients/{$user['id']}/recent_barbers") ?: [];
}

require_once __DIR__ . '/includes/header.php';
?>

<h1>Личный кабинет клиента</h1>

<?php if (!$isAnon): ?>
<div class="card">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div>
            <h2>Найти барбера поблизости</h2>
            <p class="muted">Покажем 5 самых близких к вам барберов.</p>
        </div>
        <button type="button" class="btn" onclick="findNearestBarbers()">Найти барбера поблизости</button>
    </div>
    <div id="nearestResults" class="grid" style="margin-top:16px; display:none;"></div>
</div>

<div class="card">
    <h2>Ваши последние барберы</h2>
    <?php if (empty($recentIds)): ?>
        <p class="muted">Вы ещё не записывались к барберам.</p>
    <?php else: ?>
        <div class="grid">
            <?php foreach ($recentIds as $rid): if (!isset($barbers[$rid])) continue; $rb = $barbers[$rid]; ?>
                <div class="card" style="margin:0;">
                    <h3><?= h(trim(($rb['first_name'] ?? '') . ' ' . ($rb['last_name'] ?? '')) ?: $rb['username']) ?></h3>
                    <p class="muted">Локация: <?= h($rb['address'] ?? 'Не указана') ?></p>
                    <a href="barber_profile.php?id=<?= urlencode($rid) ?>" class="btn btn-sm" style="margin-top:10px;">Открыть профиль</a>
                </div>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
</div>
<?php endif; ?>

<div class="card">
    <h2>Поиск барберов и заведений</h2>
    <form method="get" style="display:flex; gap:10px; margin-bottom:18px;">
        <input type="text" name="q" value="<?= h($query) ?>" placeholder="Введите ник барбера или название заведения...">
        <button type="submit" class="btn">Найти</button>
    </form>

    <h3>Барберы</h3>
    <div class="grid" style="margin-bottom:20px;">
        <?php if (empty($filteredBarbers)): ?>
            <p class="muted">Барберы не найдены.</p>
        <?php else: ?>
            <?php foreach ($filteredBarbers as $id => $b): ?>
                <div class="card" style="margin:0;">
                    <h3><?= h(trim(($b['first_name'] ?? '') . ' ' . ($b['last_name'] ?? '')) ?: $b['username']) ?></h3>
                    <p class="muted">@<?= h($b['username'] ?? $id) ?></p>
                    <p class="muted"><?= h($b['address'] ?? 'Локация не указана') ?></p>
                    <a href="barber_profile.php?id=<?= urlencode($id) ?>" class="btn btn-sm" style="margin-top:10px;">Записаться</a>
                </div>
            <?php endforeach; ?>
        <?php endif; ?>
    </div>

    <h3>Заведения</h3>
    <div class="grid">
        <?php if (empty($filteredEsts)): ?>
            <p class="muted">Заведения не найдены.</p>
        <?php else: ?>
            <?php foreach ($filteredEsts as $id => $e): ?>
                <div class="card" style="margin:0;">
                    <h3><?= h($e['name'] ?? $e['username']) ?></h3>
                    <p class="muted"><?= h($e['address'] ?? 'Адрес не указан') ?></p>
                    <a href="establishment.php?id=<?= urlencode($id) ?>" class="btn btn-sm btn-outline" style="margin-top:10px;">Открыть заведение</a>
                </div>
            <?php endforeach; ?>
        <?php endif; ?>
    </div>
</div>

<script>
const allBarbers = <?= json_encode(array_values(array_map(function($b) {
    return [
        'id'      => $b['id'],
        'name'    => trim(($b['first_name'] ?? '') . ' ' . ($b['last_name'] ?? '')) ?: ($b['username'] ?? ''),
        'address' => $b['address'] ?? 'Локация не указана',
        'lat'     => (float)($b['lat'] ?? 0),
        'lng'     => (float)($b['lng'] ?? 0),
    ];
}, $filteredBarbers)), JSON_UNESCAPED_UNICODE) ?>;

function haversine(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearestBarbers() {
    if (!navigator.geolocation) return alert('Геолокация не поддерживается.');
    navigator.geolocation.getCurrentPosition(pos => {
        const uLat = pos.coords.latitude;
        const uLng = pos.coords.longitude;
        const sorted = allBarbers
            .filter(b => b.lat !== 0 && b.lng !== 0)
            .map(b => ({ ...b, dist: haversine(uLat, uLng, b.lat, b.lng) }))
            .sort((a, b) => a.dist - b.dist)
            .slice(0, 5);

        const box = document.getElementById('nearestResults');
        box.style.display = 'grid';
        if (sorted.length === 0) {
            box.innerHTML = '<p class="muted">Нет барберов с указанной геолокацией.</p>';
            return;
        }
        box.innerHTML = sorted.map(b => `
            <div class="card" style="margin:0;">
                <h3>${b.name}</h3>
                <p class="muted">${b.address}</p>
                <p style="color:var(--accent); font-weight:600;">~ ${b.dist.toFixed(1)} км</p>
                <a href="barber_profile.php?id=${encodeURIComponent(b.id)}" class="btn btn-sm" style="margin-top:8px;">Открыть профиль</a>
            </div>
        `).join('');
    }, () => alert('Разрешите доступ к геолокации.'));
}
</script>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
