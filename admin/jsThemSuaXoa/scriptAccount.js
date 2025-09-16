const accountList = document.getElementById('accountList');
const addAccountForm = document.getElementById('add-account-form');
const addAccountButton = document.getElementById('addAccountButton');
let editingIndex = null; // Biến để lưu chỉ số khách hàng đang chỉnh sửa

// Tải danh sách tài khoản từ localStorage
function loadAccounts() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    accountList.innerHTML = ''; // Xóa danh sách hiện tại

    users.forEach((user, index) => {
        addAccountToList(user, index);
    });
}

// Thêm tài khoản vào danh sách
function addAccountToList(user, index) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${user.username}</td>
        <td>${user.password}</td>
        <td>
            <button class="edit-btn" title="Sửa"><i class="las la-pen"></i></button>
            <button class="delete-btn" title="Xóa"><i class="las la-trash-alt"></i></button>
        </td>
    `;
    row.querySelector('.edit-btn').addEventListener('click', () => editAccount(index));
    row.querySelector('.delete-btn').addEventListener('click', () => deleteAccount(index)); // Thêm sự kiện xóa
    accountList.appendChild(row);
}

// Hiển thị form thêm tài khoản
addAccountButton.addEventListener('click', function () {
    addAccountForm.style.display = 'block';
    document.getElementById('username').value = "";
    document.getElementById('password').value = "";

});

// Chỉnh sửa thông tin tài khoản
function editAccount(index) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users[index];

    document.getElementById('username').value = user.username;
    document.getElementById('password').value = user.password;

    addAccountForm.style.display = 'block';
    editingIndex = index; // Lưu chỉ số tài khoản đang chỉnh sửa
}

// Hàm xóa tài khoản
function deleteAccount(index) {
    // Hiện hộp thoại xác nhận
    const confirmDelete = confirm("Bạn có chắc chắn muốn xóa tài khoản này không?");
    
    // Nếu người dùng chọn "OK", thực hiện xóa
    if (confirmDelete) {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        users.splice(index, 1); // Xóa tài khoản tại chỉ số index
        localStorage.setItem('users', JSON.stringify(users)); // Cập nhật lại localStorage

        // Cập nhật lại danh sách hiển thị
        accountList.innerHTML = ''; // Xóa danh sách hiện tại
        loadAccounts(); // Tải lại danh sách
        location.reload(); // Tải lại trang

    } else {
        // Nếu người dùng chọn "Cancel", không làm gì cả
    }
}

// Xử lý sự kiện submit form
addAccountForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const user = {
        username: username,
        password: password,
    };

    const users = JSON.parse(localStorage.getItem('users')) || [];

    if (editingIndex !== null) {
        // Cập nhật thông tin tài khoản
        alert('Sửa thành công!')
        users[editingIndex] = user;
        editingIndex = null; // Reset chỉ số sau khi cập nhật
        addAccountForm.style.display = 'none';
        document.getElementById('username').value = "";
        document.getElementById('password').value = "";

        
    } else {
        // Lưu tài khoản mới vào localStorage
        users.push(user);
        alert('Thêm thành công!')
        addAccountForm.style.display = 'none';
        document.getElementById('username').value = "";
        document.getElementById('password').value = "";
    }

    localStorage.setItem('users', JSON.stringify(users));

    // Cập nhật lại danh sách hiển thị
    accountList.innerHTML = ''; // Xóa danh sách hiện tại
    loadAccounts(); // Tải lại danh sách
});

// Nút hủy
const cancelButton = document.getElementById('cancel-btn');
cancelButton.addEventListener('click', function () {
    addAccountForm.style.display = 'none';
});

// Tải danh sách khách hàng khi trang được tải
loadAccounts();

//Hàm tìm kiếm sản phẩm
const searchInput = document.getElementById('search-input');

searchInput.addEventListener('input', searchAccounts);

function searchAccounts() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const filteredUsers = users.filter(user => {
        const username = user.username.toLowerCase();

        return username.includes(searchTerm);
    });

    accountList.innerHTML = ''; // Xóa danh sách hiện tại

    filteredUsers.forEach((user, index) => {
        addAccountToList(user, index);
    });
}