document.getElementById('registerForm').addEventListener('submit', function (e) {
    e.preventDefault(); // Ngăn chặn hành vi mặc định của form

    // Lấy thông tin từ các trường nhập liệu
    const customerName = document.getElementById('customerName').value;
    const customerAddress = document.getElementById('customerAddress').value;
    const customerEmail = document.getElementById('customerEmail').value;
    const customerPassword = document.getElementById('customerPassword').value;
    const customerPhone = document.getElementById('customerPhone').value;

    // Kiểm tra tính hợp lệ của thông tin
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(customerEmail)) {
        alert('Email không hợp lệ!');
        return;
    }
    if (customerPassword.length < 6) {
        alert('Mật khẩu phải có ít nhất 6 ký tự!');
        return;
    }

    // Tạo đối tượng khách hàng
    const customer = {
        name: customerName,
        address: customerAddress,
        email: customerEmail,
        password: customerPassword,
        phone: customerPhone
    };

    // Lưu thông tin khách hàng vào localStorage
    let customers;
    try {
        customers = JSON.parse(localStorage.getItem('customers')) || [];
    } catch (e) {
        customers = [];
    }

    // Kiểm tra xem email đã tồn tại chưa
    const existingCustomer = customers.find(c => c.email === customerEmail);
    if (existingCustomer) {
        alert('Email đã tồn tại! Vui lòng sử dụng email khác.');
        return;
    }

    // Thêm khách hàng mới vào danh sách
    customers.push(customer);
    try {
        localStorage.setItem('customers', JSON.stringify(customers));
    } catch (e) {
        alert('Có lỗi xảy ra khi lưu thông tin khách hàng.');
        return;
    }

    // Thông báo thành công
    alert('Tạo tài khoản thành công!');

    // Xóa thông tin trong form sau khi đăng ký
    document.getElementById('registerForm').reset();
});