<?php
require_once __DIR__ . '/../firebase.php';
ensure_initial_data();

$settings = db()->get('settings') ?: [];
$theme = $settings['theme'] ?? 'default';
$siteTitle = $settings['site_title'] ?? 'BARBER PRO';
$bannerText = $settings['banner_text'] ?? '';
$user = current_user();
$flash = get_flash();
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= h($siteTitle) ?></title>
    <link rel="stylesheet" href="assets/style.css">
</head>
<body class="theme-<?= h($theme) ?>">
<nav class="navbar">
    <a href="index.php" class="brand"><?= h($siteTitle) ?></a>
    <div class="nav-links">
        <?php if ($user): ?>
            <span class="muted">
                <?= h($user['name'] ?? $user['username'] ?? 'Гость') ?>
                (<?= h($user['role']) ?>)
            </span>
            <?php if ($user['role'] === 'client'): ?>
                <a href="client.php" class="btn btn-sm btn-outline">Поиск барберов</a>
            <?php elseif ($user['role'] === 'barber'): ?>
                <a href="barber_panel.php" class="btn btn-sm btn-outline">Кабинет барбера</a>
                <a href="barber_profile.php?id=<?= urlencode($user['id']) ?>" class="btn btn-sm btn-outline">Мой профиль</a>
            <?php elseif ($user['role'] === 'establishment'): ?>
                <a href="establishment_panel.php" class="btn btn-sm btn-outline">Кабинет заведения</a>
                <a href="establishment.php?id=<?= urlencode($user['id']) ?>" class="btn btn-sm btn-outline">Страница заведения</a>
            <?php elseif ($user['role'] === 'admin'): ?>
                <a href="admin.php" class="btn btn-sm btn-outline">Админ-панель</a>
            <?php endif; ?>
            <a href="logout.php" class="btn btn-sm btn-danger">Выйти</a>
        <?php else: ?>
            <a href="index.php" class="btn btn-sm">Вход</a>
        <?php endif; ?>
    </div>
</nav>
<?php if ($bannerText): ?>
    <div class="banner"><?= h($bannerText) ?></div>
<?php endif; ?>
<div class="container">
    <?php if ($flash): ?>
        <div class="alert alert-<?= $flash['type'] === 'success' ? 'success' : 'error' ?>">
            <?= h($flash['message']) ?>
        </div>
    <?php endif; ?>
