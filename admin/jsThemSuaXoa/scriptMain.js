document.addEventListener("DOMContentLoaded", function() {
    // Lấy dữ liệu sản phẩm từ localStorage
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const customers = JSON.parse(localStorage.getItem('customers')) || [];
    
    // Lấy phần tử tbody để chèn dữ liệu
    const productList = document.getElementById("productList");
    const customerList = document.getElementById('customerList');

    // Duyệt qua từng sản phẩm và thêm vào bảng
    products.forEach(product => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${product.name}</td>
            <td>${product.quantity}</td>
            <td>${product.price}</td>
            <td>Còn hàng</td>
        `;
        productList.appendChild(row);
    });
    customers.forEach(customer => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${customer.name}</td>
            <td>${customer.phone}</td>
        `;
        customerList.appendChild(row);
    });
});

// Hàm để đếm số lượng khách hàng và sản phẩm từ local storage
function countItems() {
    // Lấy danh sách khách hàng từ local storage
    const customers = JSON.parse(localStorage.getItem("customers")) || [];
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const orders = JSON.parse(localStorage.getItem("allOrders")) || [];

    // Đếm số lượng khách hàng và sản phẩm
    const customerCount = customers.length;
    const productCount = products.length;
    const orderCount = orders.length;

    // Cập nhật số lượng lên giao diện
    document.querySelector('.card-single:nth-child(1) h1').textContent = customerCount; // Khách hàng
    document.querySelector('.card-single:nth-child(2) h1').textContent = productCount; // Sản phẩm
    document.querySelector('.card-single:nth-child(3) h1').textContent = orderCount; // Đơn hàng
}

// Gọi hàm đếm khi trang được tải
window.onload = countItems;

// Hàm tính tổng thu nhập
function calculateTotalIncome() {
    // Lấy dữ liệu từ localStorage
    var allOrders = localStorage.getItem("allOrders");
    
    // Kiểm tra xem có dữ liệu không
    if (allOrders) {
        // Chuyển đổi dữ liệu từ chuỗi JSON thành mảng đối tượng
        var orders = JSON.parse(allOrders);
        
        // Khởi tạo biến tổng thu nhập
        var totalIncome = 0;

        // Lặp qua mảng và cộng dồn giá trị của price
        for (var i = 0; i < orders.length; i++) {
            totalIncome += parseFloat(orders[i].price); // Chuyển đổi price thành số
        }

        // Hiển thị tổng thu nhập lên giao diện
        document.querySelector('.card-single:nth-child(4) h1').textContent = '$' + totalIncome.toLocaleString() +"₫"; // Định dạng số
    }
}

// Gọi hàm tính tổng thu nhập khi trang được tải
window.onload = function() {
    countItems();
    calculateTotalIncome();
};

// Dữ liệu doanh thu mẫu cho 12 tháng
const revenueData = [1200, 1500, 1800, 2000, 2500, 3000, 3500, 4000, 4500, 5000, 5500, 6000];

// Tạo biểu đồ
const ctx = document.getElementById('revenueChart').getContext('2d');
const revenueChart = new Chart(ctx, {
    type: 'line', // Loại biểu đồ (line, bar, pie, ...)
    data: {
        labels: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'],
        datasets: [{
            label: 'Doanh thu',
            data: revenueData,
            borderColor: 'rgba(75, 192, 192, 1)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderWidth: 1
        }]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});