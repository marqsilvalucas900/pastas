# Meu Projeto MVC

Este é um projeto MVC simples em PHP.

## Estrutura

- `app/`: Contém o código da aplicação (Controllers, Models, Views).
- `public/`: Diretório acessível publicamente (js, css, index.php).
- `config/`: Arquivos de configuração.
- `vendor/`: Dependências do Composer.

## Como rodar

1. Instale as dependências:

   ```bash
   composer install
   ```

2. Configure o banco de dados em `.env`.

3. Inicie o servidor embutido do PHP (para desenvolvimento):
   ```bash
   php -S localhost:8000 -t public
   ```
