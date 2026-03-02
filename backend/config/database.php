<?php
class Database {
    private string $host     = 'localhost';
    private string $db_name  = 'matrimony_db';
    private string $username = 'root';
    private string $password = 'Sangamvivah@db14';
    private ?PDO   $conn     = null;

    public function connect(): PDO {
        if ($this->conn !== null) return $this->conn;
        try {
            $dsn = "mysql:host={$this->host};dbname={$this->db_name};charset=utf8mb4";
            $this->conn = new PDO($dsn, $this->username, $this->password, [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ]);
        } catch (PDOException $e) {
            http_response_code(500);
            header('Content-Type: application/json');
            die(json_encode(['success' => false, 'error' => 'Database connection failed']));
        }
        return $this->conn;
    }
}
