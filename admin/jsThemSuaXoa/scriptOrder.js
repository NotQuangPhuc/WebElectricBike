const orderList = document.getElementById('orderList');
const addOrderForm = document.getElementById('add-order-form');
const cacelOrderList = document.getElementById('cacelOrderList');

let editingIndex = null;

// Tải danh sách đơn hàng từ localStorage
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('allOrders')) || [];
    const canceledOrders = JSON.parse(localStorage.getItem('allCancelOrders')) || [];
    orderList.innerHTML = ''; // Xóa danh sách hiện tại
    orders.forEach((order, index) => {
        addOrderToList(order, index);
    })
    canceledOrders.forEach((canceledOrder, index) => {
        addCanceledOrderToList(canceledOrder, index);
    }
    );
}

// Thêm đơn hàng vào danh sách
function addOrderToList(order, index) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${order.orderId}</td>
        <td>${order.products}</td>
        <td>${order.count}</td>
        <td>${order.price}</td>
        <td>${order.customerName}</td>
        <td>${order.orderDate}</td>
        <td>${order.paymentMethod}</td>
        <td>${order.orderStatus}</td>
        <td>
            <button class="edit-btn" title="Sửa"><i class="las la-pen"></i></button>
            <button class="delete-btn" title="Xóa"><i class="las la-trash-alt"></i></button>
        </td>
    `;
    row.querySelector('.edit-btn').addEventListener('click', () => editOrder(index));
    row.querySelector('.delete-btn').addEventListener('click', () => deleteOrder(index)); // Thêm sự kiện xóa
    orderList.appendChild(row);
}

// Thêm đơn hàng hủy vào danh sách
function addCanceledOrderToList(canceledOrder, index) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${canceledOrder.orderId}</td>
        <td>${canceledOrder.products}</td>
        <td>${canceledOrder.count}</td>
        <td>${canceledOrder.price}</td>
        <td>${canceledOrder.customerName}</td>
        <td>${canceledOrder.orderDate}</td>
        <td>${canceledOrder.cancellationDate}</td>
    `;
    cacelOrderList.appendChild(row);
}

// Chỉnh sửa thông tin đơn hàng
function editOrder(index) {
    const orders = JSON.parse(localStorage.getItem('allOrders')) || [];
    const order = orders[index];

    document.getElementById('orderStatus').value = order.orderStatus;

    addOrderForm.style.display = 'block';
    editingIndex = index; // Lưu chỉ số đơn hàng đang chỉnh sửa
}

// Hàm xóa đơn hàng
function deleteOrder(index) {
    const orders = JSON.parse(localStorage.getItem('allOrders')) || [];
    const canceledOrder = orders[index]; // Lưu thông tin đơn hàng cần xóa

    // Hỏi xác nhận trước khi xóa
    const confirmation = confirm(`Bạn có chắc muốn hủy đơn hàng với mã vận đơn: ${canceledOrder.orderId} không?`);
    if (!confirmation) {
        return; // Nếu người dùng không xác nhận, thoát khỏi hàm
    }

    // Xóa đơn hàng khỏi danh sách
    orders.splice(index, 1);

    // Lưu danh sách đơn hàng đã cập nhật vào localStorage
    localStorage.setItem('allOrders', JSON.stringify(orders));

    // Thêm thông tin đơn hàng hủy vào allCancelOrders
    const canceledOrders = JSON.parse(localStorage.getItem('allCancelOrders')) || [];
    const cancellationInfo = {
        orderId: canceledOrder.orderId,
        products: canceledOrder.products,
        count: canceledOrder.count,
        price: canceledOrder.price,
        customerName: canceledOrder.customerName,
        orderDate: canceledOrder.orderDate,
        cancellationDate: new Date().toLocaleDateString() // Ngày hủy đơn
    };
    canceledOrders.push(cancellationInfo);
    localStorage.setItem('allCancelOrders', JSON.stringify(canceledOrders));

    // Cập nhật lại danh sách hiển thị
    orderList.innerHTML = ''; // Xóa danh sách hiện tại
    loadOrders(); // Tải lại danh sách
    location.reload();
}

// Xử lý sự kiện submit form
addOrderForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const orderStatus = document.getElementById('orderStatus').value;
    const orders = JSON.parse(localStorage.getItem('allOrders')) || [];

    if (editingIndex !== null) {
        // Cập nhật thông tin orderStatus
        alert('Sửa thành công!');
        orders[editingIndex].orderStatus = orderStatus; // Chỉ cập nhật orderStatus
        editingIndex = null; // Reset chỉ số sau khi cập nhật
        addOrderForm.style.display = 'none';
        location.reload()
    } else {

    }

    localStorage.setItem('allOrders', JSON.stringify(orders));

    // Cập nhật lại danh sách hiển thị
    orderList.innerHTML = ''; // Xóa danh sách hiện tại
    loadOrders(); // Tải lại danh sách
});

// Nút hủy
const cancelButton = document.getElementById('cancel-btn');
cancelButton.addEventListener('click', function () {
    addOrderForm.style.display = 'none';
});

//Hàm tìm kiếm sản phẩm
const searchInput = document.getElementById('search-input');

searchInput.addEventListener('input', searchOrders);

function searchOrders() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const orders = JSON.parse(localStorage.getItem('allOrders')) || [];

    const filteredOrders = orders.filter(order => {
        const productname = order.products.toLowerCase();
        const customerName = order.customerName.toLowerCase();

        return productname.includes(searchTerm) || customerName.includes(searchTerm);
    });

    orderList.innerHTML = ''; // Xóa danh sách hiện tại

    filteredOrders.forEach((order, index) => {
        addOrderToList(order, index);
    });
}

loadOrders();