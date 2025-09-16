// Khi đăng xuất, xóa trạng thái đăng nhập
document.getElementById('logoutButton')?.addEventListener('click', function () {
    const confirmDelete = confirm("Bạn có chắc chắn muốn đăng xuất không?");
    
    if (confirmDelete) {
        localStorage.removeItem('loggedIn'); // Xóa trạng thái đăng nhập
        alert('Bạn đã đăng xuất thành công!');
        window.location.href = 'login.html'; // Chuyển hướng về trang đăng nhập

    } else {
        // Nếu người dùng chọn "Cancel", không làm gì cả
    }
});

// Kiểm tra trạng thái đăng nhập
if (!localStorage.getItem('loggedIn')) {
    window.location.href = 'login.html'; // Nếu chưa đăng nhập, chuyển hướng về trang đăng nhập
}

// Tải danh sách khách hàng từ localStorage
function loadCustomers() {
    const customers = JSON.parse(localStorage.getItem('customers')) || [];
    customers.forEach(customer => {
        addCustomerToList(customer);
    });
}