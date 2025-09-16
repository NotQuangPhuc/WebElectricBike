const users = JSON.parse(localStorage.getItem('users')) || [];

document.getElementById('registerForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (users.some(user => user.username === username)) {
        alert('Tên đăng nhập đã tồn tại!');
        return;
    }

    users.push({ username, password });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Đăng ký thành công! Bạn có thể đăng nhập ngay.');
    window.location.href = 'login.html';
});
// Trong phần đăng nhập, thêm logic để lưu trạng thái đăng nhập
document.getElementById('loginForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    const user = users.find(user => user.username === username && user.password === password);
    if (user) {
        localStorage.setItem('loggedIn', true); // Lưu trạng thái đăng nhập
        alert('Đăng nhập thành công!');
        localStorage.setItem("loggedInUsername", username); // Lưu tên đăng nhập
        window.location.href = 'main.html';
    } else {
        alert('Tên đăng nhập hoặc mật khẩu không đúng!');
    }
});