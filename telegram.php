<?php
require_once __DIR__ . '/config.php';

function send_telegram_message(string $chatId, string $text): bool {
    $token = TELEGRAM_BOT_TOKEN;
    if (!$token || !$chatId) {
        return false;
    }

    $url = "https://api.telegram.org/bot{$token}/sendMessage";
    $payload = [
        'chat_id'    => $chatId,
        'text'       => $text,
        'parse_mode' => 'HTML',
    ];

    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($payload));
        curl_setopt($ch, CURLOPT_TIMEOUT, 8);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
        $res = curl_exec($ch);
        curl_close($ch);
        return $res !== false;
    }

    $ctx = stream_context_create([
        'http' => [
            'method'  => 'POST',
            'header'  => "Content-Type: application/x-www-form-urlencoded\r\n",
            'content' => http_build_query($payload),
            'timeout' => 8,
        ],
        'ssl' => [
            'verify_peer'      => false,
            'verify_peer_name' => false,
        ],
    ]);
    return @file_get_contents($url, false, $ctx) !== false;
}

function notify_barber_booking(array $barber, array $booking): void {
    $chatId = trim($barber['telegram_chat_id'] ?? '');
    if ($chatId === '') {
        return;
    }

    $msg = "<b>Новая запись!</b>\n\n"
         . "<b>Услуга:</b> " . htmlspecialchars($booking['service_name'] ?? '', ENT_QUOTES, 'UTF-8')
         . " (" . htmlspecialchars($booking['service_price'] ?? '', ENT_QUOTES, 'UTF-8') . ")\n"
         . "<b>Время:</b> " . htmlspecialchars($booking['time_slot'] ?? '', ENT_QUOTES, 'UTF-8') . "\n"
         . "<b>Клиент:</b> " . htmlspecialchars($booking['client_name'] ?? '', ENT_QUOTES, 'UTF-8') . "\n"
         . "<b>Телефон:</b> " . htmlspecialchars($booking['client_phone'] ?? '', ENT_QUOTES, 'UTF-8') . "\n";

    if (!empty($booking['comment'])) {
        $msg .= "<b>Комментарий:</b> " . htmlspecialchars($booking['comment'], ENT_QUOTES, 'UTF-8') . "\n";
    }

    send_telegram_message($chatId, $msg);
}
