<h1>User List</h1>
<ul>
    <?php foreach ($users as $user): ?>
        <li>
            <a href="/user/show?id=<?= $user['id'] ?>">
                <?= htmlspecialchars($user['name']) ?>
            </a>
        </li>
    <?php endforeach; ?>
</ul>