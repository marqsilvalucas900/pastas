<h1>User Profile</h1>
<p><strong>ID:</strong> <?= $user['id'] ?></p>
<p><strong>Name:</strong> <?= htmlspecialchars($user['name']) ?></p>
<p><strong>Email:</strong> <?= htmlspecialchars($user['email']) ?></p>
<a href="/user">Back to List</a>