<?php
require_once __DIR__ . '/firebase.php';
ensure_initial_data();

// Redirect if already logged in
if ($u = current_user()) {
    $map = [
        'client'        => 'client.php',
        'barber'        => 'barber_panel.php',
        'establishment' => 'establishment_panel.php',
        'admin'         => 'admin.php',
    ];
    redirect($map[$u['role']] ?? 'client.php');
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';

    if ($action === 'anon_client') {
        $_SESSION['user'] = [
            'id'        => 'anon_' . uniqid(),
            'username'  => 'Гость',
            'name'      => 'Анонимный клиент',
            'role'      => 'client',
            'anonymous' => true,
        ];
        redirect('client.php');
    }

    if ($action === 'register_client') {
        $username = trim($_POST['username'] ?? '');
        $password = $_POST['password'] ?? '';
        $name     = trim($_POST['name'] ?? '');
        $phone    = trim($_POST['phone'] ?? '');

        if (!$username || !$password || !$name) {
            set_flash('error', 'Заполните логин, пароль и имя.');
            redirect('index.php');
        }

        $safeKey = preg_replace('/[^a-zA-Z0-9_-]/', '_', strtolower($username));
        $existing = db()->get("users/clients/{$safeKey}");
        if ($existing) {
            set_flash('error', 'Такой логин уже занят.');
            redirect('index.php');
        }

        $clientData = [
            'id'             => $safeKey,
            'username'       => $username,
            'password'       => password_hash($password, PASSWORD_DEFAULT),
            'name'           => $name,
            'phone'          => $phone,
            'role'           => 'client',
            'recent_barbers' => [],
        ];
        db()->set("users/clients/{$safeKey}", $clientData);
        $_SESSION['user'] = $clientData + ['anonymous' => false];
        set_flash('success', 'Регистрация прошла успешно!');
        redirect('client.php');
    }

    if ($action === 'login') {
        $role     = $_POST['role'] ?? 'client';
        $username = trim($_POST['username'] ?? '');
        $password = $_POST['password'] ?? '';

        $rolePaths = [
            'client'        => 'users/clients',
            'barber'        => 'users/barbers',
            'establishment' => 'users/establishments',
            'admin'         => 'users/admins',
        ];
        $path = $rolePaths[$role] ?? null;
        if (!$path || !$username || !$password) {
            set_flash('error', 'Введите логин и пароль.');
            redirect('index.php');
        }

        $all = db()->get($path) ?: [];
        $found = null;
        $foundId = null;
        foreach ($all as $id => $record) {
            if (strcasecmp($record['username'] ?? '', $username) === 0) {
                $found = $record;
                $foundId = $id;
                break;
            }
        }

        if (!$found || !password_verify($password, $found['password'] ?? '')) {
            set_flash('error', 'Неверный логин или пароль.');
            redirect('index.php');
        }

        $found['id'] = $foundId;
        $found['role'] = $role;
        $found['anonymous'] = false;
        $_SESSION['user'] = $found;

        $redirects = [
            'client'        => 'client.php',
            'barber'        => 'barber_panel.php',
            'establishment' => 'establishment_panel.php',
            'admin'         => 'admin.php',
        ];
        redirect($redirects[$role]);
    }
}

require_once __DIR__ . '/includes/header.php';
?>

<div class="card" style="max-width: 680px; margin: 20px auto;">
    <h1>Добро пожаловать</h1>
    <p class="muted" style="margin-bottom: 18px;">Выберите, как вы хотите войти в систему:</p>

    <div class="tabs">
        <button type="button" class="tab-btn active" onclick="showTab('client', this)">Войти как клиент</button>
        <button type="button" class="tab-btn" onclick="showTab('barber', this)">Войти как барбер</button>
        <button type="button" class="tab-btn" onclick="showTab('establishment', this)">Войти как заведение</button>
        <button type="button" class="tab-btn" onclick="showTab('admin', this)">Войти как админ</button>
    </div>

    <!-- CLIENT TAB -->
    <div id="tab-client" class="tab-content">
        <div style="margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid var(--border);">
            <h3>Быстрый вход</h3>
            <p class="muted" style="margin-bottom: 10px;">Ищите барберов по нику или заведения без регистрации.</p>
            <form method="post">
                <input type="hidden" name="action" value="anon_client">
                <button type="submit" class="btn btn-outline">Войти анонимно</button>
            </form>
        </div>

        <div class="grid-2">
            <div>
                <h3>Вход для клиента</h3>
                <form method="post">
                    <input type="hidden" name="action" value="login">
                    <input type="hidden" name="role" value="client">
                    <div class="form-group">
                        <label>Логин</label>
                        <input type="text" name="username" required>
                    </div>
                    <div class="form-group">
                        <label>Пароль</label>
                        <input type="password" name="password" required>
                    </div>
                    <button type="submit" class="btn">Войти</button>
                </form>
            </div>
            <div>
                <h3>Регистрация клиента</h3>
                <form method="post">
                    <input type="hidden" name="action" value="register_client">
                    <div class="form-group">
                        <label>Ваше имя</label>
                        <input type="text" name="name" required>
                    </div>
                    <div class="form-group">
                        <label>Телефон</label>
                        <input type="tel" name="phone" placeholder="+998...">
                    </div>
                    <div class="form-group">
                        <label>Логин</label>
                        <input type="text" name="username" required>
                    </div>
                    <div class="form-group">
                        <label>Пароль</label>
                        <input type="password" name="password" required>
                    </div>
                    <button type="submit" class="btn">Зарегистрироваться</button>
                </form>
            </div>
        </div>
    </div>

    <!-- BARBER TAB -->
    <div id="tab-barber" class="tab-content" style="display:none;">
        <h3>Вход для парикмахера / барбера</h3>
        <form method="post">
            <input type="hidden" name="action" value="login">
            <input type="hidden" name="role" value="barber">
            <div class="form-group">
                <label>Логин</label>
                <input type="text" name="username" required>
            </div>
            <div class="form-group">
                <label>Пароль</label>
                <input type="password" name="password" required>
            </div>
            <button type="submit" class="btn">Войти как барбер</button>
        </form>
    </div>

    <!-- ESTABLISHMENT TAB -->
    <div id="tab-establishment" class="tab-content" style="display:none;">
        <h3>Вход для заведения</h3>
        <form method="post">
            <input type="hidden" name="action" value="login">
            <input type="hidden" name="role" value="establishment">
            <div class="form-group">
                <label>Логин</label>
                <input type="text" name="username" required>
            </div>
            <div class="form-group">
                <label>Пароль</label>
                <input type="password" name="password" required>
            </div>
            <button type="submit" class="btn">Войти как заведение</button>
        </form>
    </div>

    <!-- ADMIN TAB -->
    <div id="tab-admin" class="tab-content" style="display:none;">
        <h3>Вход для администратора</h3>
        <form method="post">
            <input type="hidden" name="action" value="login">
            <input type="hidden" name="role" value="admin">
            <div class="form-group">
                <label>Логин</label>
                <input type="text" name="username" required>
            </div>
            <div class="form-group">
                <label>Пароль</label>
                <input type="password" name="password" required>
            </div>
            <button type="submit" class="btn">Войти как админ</button>
        </form>
    </div>
</div>

<script>
function showTab(name, btn) {
    document.querySelectorAll('.tab-content').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById('tab-' + name).style.display = 'block';
    btn.classList.add('active');
}
</script>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
