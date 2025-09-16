document.addEventListener('DOMContentLoaded', function () {
    // Kiểm tra trạng thái đăng nhập
    const currentUser  = localStorage.getItem('currentUser');
    if (currentUser ) {
        // Nếu đã đăng nhập, hiển thị quản lý tài khoản và nút đăng xuất
        document.getElementById('accountManagement').style.display = 'block';
        document.getElementById('logoutButton').style.display = 'block';
        document.getElementById('login').style.display = 'none';
        document.getElementById('register').style.display = 'none';
    } else {

    }
    // Xử lý sự kiện đăng xuất
    document.getElementById('logoutButton').addEventListener('click', function () {
        localStorage.removeItem('currentUser'); // Xóa thông tin người dùng
        alert('Đăng xuất thành công!');
        window.location.href = 'index.html';
    });
});

// const products = [
//     "Xe Đạp Điện E-Bike BOMELLI 18 Nhún Sau",
//     "Xe Đạp Điện E-Bike Bomelli Bồ Câu 18",
//     "Xe Đạp Điện E-BIKE DK Miku Max S – Bánh 16 Inches",
//     "Xe Đạp Điện E-BIKE DK Poke New Z – Bánh 16 Inches",
//     "Xe Đạp Điện E-BIKE DK Tron Z – Bánh 18 Inches",
//     "Xe Đạp Điện E-Bike GIANT Talon E+ 3 29ER",
//     "Xe Đạp Điện E-Bike HITASA IM23",
//     "Xe Đạp Điện E-Bike YADEA I-Fun",
//     "Xe Đạp Điện E-Bike JVC G8- Bánh 14 Inches",
//     "Xe Đạp Điện E-Bike YADEA IGO",
//     "Xe Đạp Điện E-BIKE HITASA S168",
//     "Xe Đạp Điện E-Bike Yadea I6",
//     "Xe Đạp Điện E-Bike BOMELLI B16",
//     "Xe Đạp Điện E-BIKE DK Poke New Z – Bánh 16 Inches",
//     "Xe Đạp Điện E-BIKE DK Tron Z – Bánh 18 Inches",
//     "Xe Đạp Điện E-Bike HITASA IM23",
//     "Xe Đạp Điện E-BIKE HITASA S168",
//     "Xe Đạp Điện E-BIKE JVC Cap One",
//     "Xe Đạp Điện E-Bike JVC G10 One",
//     "Xe Đạp Điện E-Bike JVC G10 Premium- Bánh 16 Inches",
//     "Xe Đạp Điện E-Bike JVC G8 Cute Mini – Bánh 14 Inches",
//     "Xe Đạp Điện E-BIKE JVC G8 Plus – Bánh 16 Inches",
//     "Xe Đạp Điện E-Bike JVC G8 Sport – Bánh 14 Inches",
//     "Xe Đạp Điện E-Bike JVC G8- Bánh 14 Inches",
//     "Xe Đạp Điện E-Bike YADEA I-Fun",
//     "Xe Đạp Điện E-Bike Yadea I6",
//     "Xe Đạp Điện E-Bike YADEA I6 – AQ Thiên Năng",
// ];

// function showSuggestions(value) {
//     const suggestions = document.getElementById('suggestions');
//     suggestions.innerHTML = '';
//     if (value.length === 0) {
//         suggestions.style.display = 'none';
//         return;
//     }
    
//     const filteredProducts = products.filter(product => product.toLowerCase().includes(value.toLowerCase()));
    
//     filteredProducts.forEach(product => {
//         const li = document.createElement('li');
//         li.textContent = product;
//         li.onclick = () => {
//             document.getElementById('search-input').value = product;
//             suggestions.style.display = 'none';
//         };
//         suggestions.appendChild(li);
//     });
    
//     suggestions.style.display = filteredProducts.length > 0 ? 'block' : 'none';
// }

const products = [
    {
        name: "Xe Đạp Điện E-Bike BOMELLI 18 Nhún Sau",
        image: "./assets/img-products/img-product-xe-dien-hoc-sinh/product1.png",
        link: "detail_product1.html"
    },
    {
        name: "Xe Đạp Điện E-Bike Bomelli Bồ Câu 18",
        image: "./assets/img-products/img-product-xe-dien-hoc-sinh/product2.png",
        link: "detail_product2.html"
    },
    {
        name: "Xe Đạp Điện E-BIKE DK Miku Max S – Bánh 16 Inches",
        image: "./assets/img-products/img-product-xe-dien-hoc-sinh/product3.png",
        link: "detail_product3.html"
    },
    // Thêm các sản phẩm khác ở đây
];

function showSuggestions(value) {
    const suggestions = document.getElementById('suggestions');
    suggestions.innerHTML = '';
    if (value.length === 0) {
        suggestions.style.display = 'none';
        return;
    }

    const filteredProducts = products.filter(product => product.name.toLowerCase().includes(value.toLowerCase()));
    
    if (filteredProducts.length > 0) {
        filteredProducts.forEach(product => {
            const suggestionItem = document.createElement('li');
            suggestionItem.innerHTML = `
                <a href="${product.link}">
                    <img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px;">
                    ${product.name}
                </a>
            `;
            suggestions.appendChild(suggestionItem);
        });
        suggestions.style.display = 'block';
    } else {
        suggestions.style.display = 'none';
    }
}