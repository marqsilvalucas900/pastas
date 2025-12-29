<h2>Login</h2>

<?php if (isset($error)): ?>
    <p style="color: red;"><?= $error ?></p>
<?php endif; ?>
<!-- Ajunta os campos para ficarem alinhados -->
<!-- coloca os campos abaixo das labels -->
<form action="/login" method="POST">
    <div style="margin-bottom: 10px;">
        <label for="email">Email</label><br>
        <input type="email" id="email" name="email" required>
    </div>
    <div style="margin-bottom: 10px;">
        <label for="password">Password</label><br>
        <input type="password" id="password" name="password" required>
    </div>
    <button type="submit" style="margin-top: 10px;">Login</button>
</form>