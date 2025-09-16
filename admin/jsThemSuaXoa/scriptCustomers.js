const customerList = document.getElementById('customerList');
const addCustomerForm = document.getElementById('add-customer-form');
const addCustomerButton = document.getElementById('addCustomerButton');
let editingIndex = null; // Biến để lưu chỉ số khách hàng đang chỉnh sửa

// Tải danh sách khách hàng từ localStorage
function loadCustomers() {
    const customers = JSON.parse(localStorage.getItem('customers')) || [];
    customerList.innerHTML = ''; // Xóa danh sách hiện tại
    customers.forEach((customer, index) => {
        addCustomerToList(customer, index);
    });
}

// Thêm khách hàng vào danh sách
function addCustomerToList(customer, index) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${customer.name}</td>
        <td>${customer.address}</td>
        <td>${customer.email}</td>
        <td>${customer.password}</td>
        <td>${customer.phone}</td>
        <td>
            <button class="edit-btn" title="Sửa"><i class="las la-pen"></i></button>
            <button class="delete-btn" title="Xóa"><i class="las la-trash-alt"></i></button>
        </td>
    `;
    row.querySelector('.edit-btn').addEventListener('click', () => editCustomer(index));
    row.querySelector('.delete-btn').addEventListener('click', () => deleteCustomer(index)); // Thêm sự kiện xóa
    customerList.appendChild(row);
}

// Hiển thị form thêm khách hàng
addCustomerButton.addEventListener('click', function () {
    addCustomerForm.style.display = 'block';
    document.getElementById('customerName').value = "";
    document.getElementById('customerAddress').value = "";
    document.getElementById('customerEmail').value = "";
    document.getElementById('customerPassword').value = "";
    document.getElementById('customerPhone').value = "";
});

// Chỉnh sửa thông tin khách hàng
function editCustomer(index) {
    const customers = JSON.parse(localStorage.getItem('customers')) || [];
    const customer = customers[index];

    document.getElementById('customerName').value = customer.name;
    document.getElementById('customerAddress').value = customer.address;
    document.getElementById('customerEmail').value = customer.email;
    document.getElementById('customerPassword').value = customer.password;
    document.getElementById('customerPhone').value = customer.phone;

    addCustomerForm.style.display = 'block';
    editingIndex = index; // Lưu chỉ số khách hàng đang chỉnh sửa
}

// Hàm xóa khách hàng
function deleteCustomer(index) {
    // Hiện hộp thoại xác nhận
    const confirmDelete = confirm("Bạn có chắc chắn muốn xóa khách hàng này không?");
    
    // Nếu người dùng chọn "OK", thực hiện xóa
    if (confirmDelete) {
        const customers = JSON.parse(localStorage.getItem('customers')) || [];
        customers.splice(index, 1); // Xóa khách hàng tại chỉ số index
        localStorage.setItem('customers', JSON.stringify(customers)); // Cập nhật lại localStorage

        // Cập nhật lại danh sách hiển thị
        customerList.innerHTML = ''; // Xóa danh sách hiện tại
        loadCustomers(); // Tải lại danh sách
        location.reload(); // Tải lại trang

    } else {
        // Nếu người dùng chọn "Cancel", không làm gì cả
    }
}

// Xử lý sự kiện submit form
addCustomerForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const customerName = document.getElementById('customerName').value;
    const customerAddress = document.getElementById('customerAddress').value;
    const customerEmail = document.getElementById('customerEmail').value;
    const customerPassword = document.getElementById('customerPassword').value;
    const customerPhone = document.getElementById('customerPhone').value;

    const customer = {
        name: customerName,
        address: customerAddress,
        email: customerEmail,
        password: customerPassword,
        phone: customerPhone
    };

    const customers = JSON.parse(localStorage.getItem('customers')) || [];

    if (editingIndex !== null) {
        // Cập nhật thông tin khách hàng
        alert('Sửa thành công!')
        localStorage.setItem('currentUser', JSON.stringify(customer));
        customers[editingIndex] = customer;
        editingIndex = null; // Reset chỉ số sau khi cập nhật
        addCustomerForm.style.display = 'none';
        document.getElementById('customerName').value = "";
        document.getElementById('customerAddress').value = "";
        document.getElementById('customerEmail').value = "";
        document.getElementById('customerPassword').value = "";
        document.getElementById('customerPhone').value = "";
    } else {
        // Lưu khách hàng mới vào localStorage
        customers.push(customer);
        alert('Thêm thành công!')
        location.reload();
    }

    localStorage.setItem('customers', JSON.stringify(customers));

    // Cập nhật lại danh sách hiển thị
    customerList.innerHTML = ''; // Xóa danh sách hiện tại
    loadCustomers(); // Tải lại danh sách
});

// Nút hủy
const cancelButton = document.getElementById('cancel-btn');
cancelButton.addEventListener('click', function () {
    addCustomerForm.style.display = 'none';
});

// Tải danh sách khách hàng khi trang được tải
loadCustomers();

//Hàm tìm kiếm khách hàng
const searchInput = document.getElementById('search-input');

searchInput.addEventListener('input', searchCustomers);

function searchCustomers() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const customers = JSON.parse(localStorage.getItem('customers')) || [];

    const filteredCustomers = customers.filter(customer => {
        const name = customer.name.toLowerCase();
        const address = customer.address.toLowerCase();
        const email = customer.email.toLowerCase();
        const phone = customer.phone.toLowerCase();

        return name.includes(searchTerm) || address.includes(searchTerm) || email.includes(searchTerm) || phone.includes(searchTerm);
    });

    customerList.innerHTML = ''; // Xóa danh sách hiện tại

    filteredCustomers.forEach((customer, index) => {
        addCustomerToList(customer, index);
    });
}