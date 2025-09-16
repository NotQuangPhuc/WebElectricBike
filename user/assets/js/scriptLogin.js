// Xử lý sự kiện đăng nhập
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault(); // Ngăn chặn hành vi mặc định của form

    // Lấy thông tin từ các trường nhập liệu
    const loginIdentifier = document.getElementById('loginIdentifier').value;
    const loginPassword = document.getElementById('loginPassword').value;

    // Lấy danh sách khách hàng từ localStorage
    let customers;
    try {
        customers = JSON.parse(localStorage.getItem('customers')) || [];
    } catch (e) {
        customers = [];
    }

    // Kiểm tra thông tin đăng nhập
    const existingCustomer = customers.find(c => 
        (c.email === loginIdentifier || c.phone === loginIdentifier) && c.password === loginPassword
    );

    if (existingCustomer) {
        alert('Đăng nhập thành công!');
        localStorage.setItem('currentUser', JSON.stringify(existingCustomer)); // Lưu thông tin người dùng
        window.location.href = 'index.html';
    } else {
        alert('Thông tin đăng nhập không chính xác!');
    }

    // Xóa thông tin trong form sau khi đăng nhập
    document.getElementById('loginForm').reset();
});
