let editingIndex = null; // Biến để lưu chỉ số khách hàng đang chỉnh sửa
// Hàm tải thông tin tài khoản
function loadAccountInfo() {
    const accountInfo = JSON.parse(localStorage.getItem('currentUser')); // Giả sử thông tin tài khoản được lưu trong localStorage
    if (accountInfo) {
        document.getElementById('customerName').value = accountInfo.name;
        document.getElementById('customerAddress').value = accountInfo.address;
        document.getElementById('customerEmail').value = accountInfo.email;
        document.getElementById('customerPhone').value = accountInfo.phone;
        document.getElementById('customerPassword').value = accountInfo.password;
    }
}

// Gọi hàm khi trang được tải
loadAccountInfo();

// Xử lý sự kiện submit form cho thông tin tài khoản
const accountForm = document.getElementById('accountManagementForm'); // Giả sử bạn có form với id là 'account-form'

accountForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Ngăn chặn hành động mặc định của form

    const updatedAccountInfo = {
        name: document.getElementById('customerName').value,
        address: document.getElementById('customerAddress').value,
        email: document.getElementById('customerEmail').value,
        phone: document.getElementById('customerPhone').value,
        password: document.getElementById('customerPassword').value // Nếu cần thay đổi mật khẩu
    };

    // Cập nhật thông tin tài khoản vào localStorage
    localStorage.setItem('currentUser', JSON.stringify(updatedAccountInfo));
    
    // Cập nhật thông tin vào mảng customers
    const customers = JSON.parse(localStorage.getItem('customers')) || [];
    
    // Tìm chỉ số của khách hàng trong mảng
    const index = customers.findIndex(customer => customer.email === updatedAccountInfo.email);
    
    if (index !== -1) {
        // Cập nhật thông tin khách hàng
        customers[index] = updatedAccountInfo;
        localStorage.setItem('customers', JSON.stringify(customers));
        alert('Cập nhật thông tin tài khoản thành công!');
    } else {
        alert('Không tìm thấy khách hàng để cập nhật!');
    }

    // Có thể làm mới thông tin hiển thị
    loadAccountInfo();
});