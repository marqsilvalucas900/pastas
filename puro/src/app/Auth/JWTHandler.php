<?php

namespace App\Auth;

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class JWTHandler
{
    private string $secret;
    private int $expiration;
    private string $algorithm = 'HS256';

    public function __construct()
    {
        // Carrega configurações do ambiente ou usa padrões
        $this->secret = $_ENV['JWT_SECRET'] ?? 'default_secret_key_change_me';
        $this->expiration = (int) ($_ENV['JWT_EXP'] ?? 3600);
    }

    /**
     * Gera um token JWT com os dados fornecidos
     */
    public function encode(array $data): string
    {
        $issuedAt = time();
        $expire = $issuedAt + $this->expiration;

        $payload = array_merge($data, [
            'iat' => $issuedAt, // Emitido em
            'exp' => $expire    // Expira em
        ]);

        return JWT::encode($payload, $this->secret, $this->algorithm);
    }

    /**
     * Decodifica e valida um token JWT.
     * Retorna o payload como array se válido, ou null se inválido.
     */
    public function decode(string $token): ?array
    {
        try {
            $decoded = JWT::decode($token, new Key($this->secret, $this->algorithm));
            return (array) $decoded;
        } catch (\Exception $e) {
            // Em produção, você pode querer logar o erro: $e->getMessage()
            return null;
        }
    }
}
