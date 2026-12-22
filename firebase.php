<?php
require_once __DIR__ . '/config.php';

class FirebaseRTDB {
    private string $baseUrl;

    public function __construct(string $baseUrl = FIREBASE_DB_URL) {
        $this->baseUrl = rtrim($baseUrl, '/');
    }

    private function request(string $method, string $path, $data = null) {
        $path = ltrim($path, '/');
        $url = "{$this->baseUrl}/{$path}.json";

        if (function_exists('curl_init')) {
            $ch = curl_init($url);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
            curl_setopt($ch, CURLOPT_TIMEOUT, 10);
            curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);

            if ($data !== null) {
                $json = json_encode($data, JSON_UNESCAPED_UNICODE);
                curl_setopt($ch, CURLOPT_POSTFIELDS, $json);
                curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
            }

            $response = curl_exec($ch);
            $err = curl_error($ch);
            curl_close($ch);

            if ($err) {
                return null;
            }
            return json_decode($response, true);
        }

        // Fallback if cURL is not enabled
        $options = [
            'http' => [
                'method'  => $method,
                'header'  => "Content-Type: application/json\r\n",
                'timeout' => 10,
            ],
            'ssl' => [
                'verify_peer'      => false,
                'verify_peer_name' => false,
            ],
        ];
        if ($data !== null) {
            $options['http']['content'] = json_encode($data, JSON_UNESCAPED_UNICODE);
        }
        $context = stream_context_create($options);
        $response = @file_get_contents($url, false, $context);
        if ($response === false) {
            return null;
        }
        return json_decode($response, true);
    }

    public function get(string $path) {
        return $this->request('GET', $path);
    }

    public function set(string $path, $data) {
        return $this->request('PUT', $path, $data);
    }

    public function push(string $path, $data): ?string {
        $res = $this->request('POST', $path, $data);
        return $res['name'] ?? null;
    }

    public function update(string $path, array $data) {
        return $this->request('PATCH', $path, $data);
    }

    public function delete(string $path) {
        return $this->request('DELETE', $path);
    }
}

function db(): FirebaseRTDB {
    static $instance = null;
    if ($instance === null) {
        $instance = new FirebaseRTDB();
    }
    return $instance;
}

/**
 * Ensures default admin and settings exist on first run.
 */
function ensure_initial_data(): void {
    $settings = db()->get('settings');
    if (!$settings) {
        db()->set('settings', [
            'theme'       => 'default',
            'site_title'  => 'BARBER PRO',
            'banner_text' => 'Премиальный сервис записи к лучшим барберам',
        ]);
    }

    $admins = db()->get('users/admins');
    if (!$admins) {
        db()->set('users/admins/admin', [
            'username' => 'admin',
            'password' => password_hash('admin123', PASSWORD_DEFAULT),
            'name'     => 'Главный Админ',
            'role'     => 'admin',
        ]);
    }
}
