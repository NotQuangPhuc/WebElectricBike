// js phần thông tin người dùng
document.addEventListener("DOMContentLoaded", function() {
    // Lấy thông tin người dùng từ localStorage
    const currentUser   = JSON.parse(localStorage.getItem('currentUser'));

    // Kiểm tra xem có thông tin người dùng hay không
    if (currentUser ) {
        // Cập nhật các trường trong form
        document.getElementById('customerName').value = currentUser .name || '';
        document.getElementById('customerAddress').value = currentUser .address || '';
        document.getElementById('customerEmail').value = currentUser .email || '';
        document.getElementById('customerPhone').value = currentUser .phone || '';
    }
});

// hàm tạo background và boder lỗi khi sai input
function background_boder_error(id) {
    id.style.border = "0.0001px solid rgb(255, 66, 79)";
    id.style.backgroundColor  = "rgb(255, 246, 247)";
}

// hàm quay lại background và boder và thông báo lỗi cùng mất bình thường khi nhập đúng
function background_boder_right(id, err) {
    id.style.border = "0.0001px solid #dbdbdb";
    id.style.backgroundColor  = "white";
    err.innerHTML = "";
}

// Hàm kiểm tra thông tin giỏ hàng và đặt hàng
function check_input_cart() {
    const data = localStorage.getItem("orders");
    const order_get = JSON.parse(data) || [];
    if (order_get.length === 0) {
        alert("Hãy thêm sản phẩm vào giỏ hàng!");
    }
}

// Hàm đặt hàng
function placeOrder(order_get) {
    const customerName = document.getElementById('customerName').value;
    const paymentMethod = document.getElementById('paymentMethod').value;

    // Kiểm tra xem có sản phẩm nào trong giỏ hàng không
    const orderProductName = document.querySelector(".oder__item-name span");
    const orderQuantity = document.querySelector("#value-count");
    
    if (!orderProductName || !orderQuantity || orderQuantity.value <= 0) {
        alert('Giỏ hàng của bạn hiện đang trống. Vui lòng thêm sản phẩm trước khi đặt hàng.');
        return; // Dừng hàm nếu không có sản phẩm
    }

    // Tạo mã vận đơn tự động
    const orderId = 'VD' + Date.now(); // Mã vận đơn dựa trên thời gian hiện tại
    const orderDate = new Date().toLocaleDateString();
    const orderStatus = 'Chờ xác nhận';
    const orderPrice = document.getElementById("tong_tien").textContent;

    // Tạo đối tượng đơn hàng
    const order = {
        orderId: orderId,
        products: orderProductName.textContent,
        count: orderQuantity.value,
        price: orderPrice,
        customerName: customerName,
        orderDate: orderDate,
        paymentMethod: paymentMethod,
        orderStatus: orderStatus
    };

    // Lưu thông tin vào local storage
    let orders = JSON.parse(localStorage.getItem('allOrders')) || [];
    orders.push(order);
    localStorage.setItem('allOrders', JSON.stringify(orders));

    alert('Đặt hàng thành công! Mã vận đơn của bạn là: ' + orderId);
    click_dele_row_cart();
    location.href='accountmanagement.html';
}

// Xóa bản ghi trong giỏ hàng
function click_dele_row_cart() {
    $(document).on('click', '.btn__dele-oder-item', function() {
        var name = $(this).closest('.oder__item').find('.oder__item-name span').text();
        var color = $(this).closest('.oder__item').find('.oder__item-color span').text().split(':')[1].trim();

        // Lấy dữ liệu từ localStorage
        var data = localStorage.getItem("orders");
        var order_get = JSON.parse(data) || [];

        // Tạo một mảng mới không chứa bản ghi cần xóa
        var updatedOrders = order_get.filter(function(item) {
            return !(item.name == name && item.color == color);
        });

        // Lưu mảng orders mới vào localStorage
        localStorage.setItem("orders", JSON.stringify(updatedOrders));
        
        updateCartSmall();
        updateCartUI();
        updateCountCart();
        updateTotalMoney();
    });
}

// Hàm cập nhật dữ liệu vào localStorage
function updateLocalStorage() {
    // Lấy tất cả các phần tử có class "oder__item"
    var orderItems = document.querySelectorAll(".oder__item");
  
    // Tạo một mảng để lưu trữ dữ liệu của các phần tử
    var orders = [];
  
    // Duyệt qua từng phần tử và lấy thông tin
    orderItems.forEach(function(item) {
        var orderItem = {
            "name": item.querySelector(".oder__item-name span").textContent,
            "price": item.querySelector(".oder__item-price span").textContent,
            "color": item.querySelector(".oder__item-color span").textContent.split(':')[1].trim(),
            "count": item.querySelector("#value-count").value,    
            "photo": item.querySelector(".oder__item-img").src,
        };                       
        orders.push(orderItem);
    });
  
    // Lưu mảng orders vào localStorage
    localStorage.setItem("orders", JSON.stringify(orders));
}

// hàm chuyển đổi giá
function getIntegerFromCurrency(currencyString) {
    return Number(currencyString.replace(/[^0-9]/g, ""));
}

// Hàm cập nhật lại tổng tiền hàng
function updateTotalMoney() {
    var orderItems1 = document.querySelectorAll(".oder__item");
    var total_money = 0;
    orderItems1.forEach(function(item1) {
        var itemPriceString = item1.querySelector(".into__money span").textContent;
        var itemPrice = getIntegerFromCurrency(itemPriceString);
        total_money += itemPrice;
    });
}

$(document).ready(function() {
    // Bắt sự kiện "click" trên container chứa các nút tăng/giảm số lượng
    document.addEventListener("click", function(event) {
        if (event.target.classList.contains("btn__item-count")) {
            updateLocalStorage(event);
            updateCartUI();
            updateTotalMoney();
            updateCartSmall();
        }
    });
    
    window.addEventListener("load", function() {
        updateTotalMoney();
    });
});