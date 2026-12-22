<?php
require_once __DIR__ . '/firebase.php';
$user = require_role('admin');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';

    if ($action === 'save_theme') {
        $theme = $_POST['theme'] ?? 'default';
        if (!array_key_exists($theme, AVAILABLE_THEMES)) {
            $theme = 'default';
        }
        db()->set('settings', [
            'theme'       => $theme,
            'site_title'  => trim($_POST['site_title'] ?? 'BARBER PRO'),
            'banner_text' => trim($_POST['banner_text'] ?? ''),
        ]);
        set_flash('success', 'Дизайн и настройки сайта обновлены!');
        redirect('admin.php');
    }

    if ($action === 'create_user') {
        $role     = $_POST['role'] ?? 'barber';
        $username = trim($_POST['username'] ?? '');
        $password = $_POST['password'] ?? '';
        $name     = trim($_POST['name'] ?? '');

        if (!$username || !$password) {
            set_flash('error', 'Укажите логин и пароль.');
            redirect('admin.php');
        }

        $safeKey = preg_replace('/[^a-zA-Z0-9_-]/', '_', strtolower($username));
        $paths = [
            'admin'         => 'users/admins',
            'barber'        => 'users/barbers',
            'establishment' => 'users/establishments',
        ];
        $path = $paths[$role] ?? null;
        if (!$path) {
            set_flash('error', 'Неверная роль.');
            redirect('admin.php');
        }

        if (db()->get("{$path}/{$safeKey}")) {
            set_flash('error', 'Пользователь с таким логином уже существует.');
            redirect('admin.php');
        }

        $data = [
            'id'       => $safeKey,
            'username' => $username,
            'password' => password_hash($password, PASSWORD_DEFAULT),
            'role'     => $role,
        ];
        if ($role === 'barber') {
            $data['first_name'] = $name ?: $username;
            $data['on_duty'] = true;
            $data['is_busy'] = false;
        } else {
            $data['name'] = $name ?: $username;
        }

        db()->set("{$path}/{$safeKey}", $data);
        set_flash('success', "Аккаунт ({$role}) «{$username}» создан!");
        redirect('admin.php');
    }
}

$settings = db()->get('settings') ?: [];
$admins = db()->get('users/admins') ?: [];
$barbers = db()->get('users/barbers') ?: [];
$establishments = db()->get('users/establishments') ?: [];

require_once __DIR__ . '/includes/header.php';
?>

<h1>Панель администратора</h1>

<div class="grid-2">
    <div class="card">
        <h2>Дизайн и праздничные темы</h2>
        <form method="post">
            <input type="hidden" name="action" value="save_theme">
            <div class="form-group">
                <label>Тема оформления (праздники / стиль)</label>
                <select name="theme">
                    <?php foreach (AVAILABLE_THEMES as $key => $label): ?>
                        <option value="<?= h($key) ?>" <?= ($settings['theme'] ?? 'default') === $key ? 'selected' : '' ?>>
                            <?= h($label) ?>
                        </option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div class="form-group">
                <label>Название сайта</label>
                <input type="text" name="site_title" value="<?= h($settings['site_title'] ?? 'BARBER PRO') ?>">
            </div>
            <div class="form-group">
                <label>Праздничный баннер (текст в шапке)</label>
                <input type="text" name="banner_text" value="<?= h($settings['banner_text'] ?? '') ?>" placeholder="Например: С Новым Годом! Скидки 20%">
            </div>
            <button type="submit" class="btn">Применить дизайн</button>
        </form>
    </div>

    <div class="card">
        <h2>Регистрация админов, барберов и заведений</h2>
        <form method="post">
            <input type="hidden" name="action" value="create_user">
            <div class="form-group">
                <label>Роль</label>
                <select name="role">
                    <option value="barber">Барбер (парикмахер)</option>
                    <option value="establishment">Заведение</option>
                    <option value="admin">Администратор</option>
                </select>
            </div>
            <div class="form-group">
                <label>Имя / Название</label>
                <input type="text" name="name" placeholder="Имя барбера или название заведения">
            </div>
            <div class="form-group">
                <label>Логин</label>
                <input type="text" name="username" required>
            </div>
            <div class="form-group">
                <label>Пароль</label>
                <input type="password" name="password" required>
            </div>
            <button type="submit" class="btn">Создать аккаунт</button>
        </form>
    </div>
</div>

<div class="card">
    <h2>Статистика пользователей</h2>
    <p>Администраторов: <strong><?= count($admins) ?></strong> | Барберов: <strong><?= count($barbers) ?></strong> | Заведений: <strong><?= count($establishments) ?></strong></p>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
