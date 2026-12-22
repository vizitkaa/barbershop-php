<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Firebase Realtime Database configuration
define('FIREBASE_DB_URL', 'https://b4rbersh0p-default-rtdb.firebaseio.com');

// Telegram Bot Token
define('TELEGRAM_BOT_TOKEN', getenv('TELEGRAM_BOT_TOKEN') ?: '8643960122:AAH_dAowr7r9A5aT3Tf_TErdqmvVPoXHas4');

// Available themes for Admin to switch (holidays & styles)
define('AVAILABLE_THEMES', [
    'default'   => 'Классический (Тёмный + Золото)',
    'newyear'   => 'Новый год (Зима + Снег)',
    'halloween' => 'Хэллоуин (Тыква + Ночь)',
    'spring'    => 'Весна / Навруз (Свежий)',
    'vip'       => 'Премиум (Изумруд)',
]);

function h($str): string {
    return htmlspecialchars((string)$str, ENT_QUOTES, 'UTF-8');
}

function redirect(string $url): void {
    header("Location: $url");
    exit;
}

function set_flash(string $type, string $message): void {
    $_SESSION['flash'] = ['type' => $type, 'message' => $message];
}

function get_flash(): ?array {
    if (!empty($_SESSION['flash'])) {
        $flash = $_SESSION['flash'];
        unset($_SESSION['flash']);
        return $flash;
    }
    return null;
}

function current_user(): ?array {
    return $_SESSION['user'] ?? null;
}

function require_role(string ...$roles): array {
    $user = current_user();
    if (!$user || !in_array($user['role'] ?? '', $roles, true)) {
        set_flash('error', 'Доступ запрещён. Пожалуйста, войдите в систему.');
        redirect('index.php');
    }
    return $user;
}
