const productList = document.getElementById('productList');
const addProductForm = document.getElementById('add-product-form');
const addProductButton = document.getElementById('addProductButton');
let editingIndex = null; // Biến để lưu chỉ số sản phẩm đang chỉnh sửa

// Tải danh sách sản phẩm từ localStorage
function loadProducts() {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    productList.innerHTML = ''; // Xóa danh sách hiện tại
    products.forEach((product, index) => {
        addProductToList(product, index);
    });
}

// Thêm sản phẩm vào danh sách
function addProductToList(product, index) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${product.name}</td>
        <td>${product.manufacturer}</td>
        <td>${product.quantity}</td>
        <td>${product.price}</td>
        <td><img src="${product.image}" alt="${product.name}" style="max-width: 60px; max-height: 50px"></td>
        <td>
            <button class="edit-btn" title="Sửa"><i class="las la-pen"></i></button>
            <button class="delete-btn" title="Xóa"><i class="las la-trash-alt"></i></button>
        </td>
    `;
    row.querySelector('.edit-btn').addEventListener('click', () => editProduct(index));
    row.querySelector('.delete-btn').addEventListener('click', () => deleteProduct(index)); // Thêm sự kiện xóa
    productList.appendChild(row);
}

// Hiển thị form thêm sản phẩm
addProductButton.addEventListener('click', function () {
    addProductForm.style.display = 'block';
    document.getElementById('productName').value = "";
    document.getElementById('manufacturer').value = "";
    document.getElementById('quantity').value = "";
    document.getElementById('price').value = "";
    document.getElementById('productImage').value = "";
});

// Chỉnh sửa thông tin sản phẩm
function editProduct(index) {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const product = products[index];

    document.getElementById('productName').value = product.name;
    document.getElementById('manufacturer').value = product.manufacturer;
    document.getElementById('quantity').value = product.quantity;
    document.getElementById('price').value = product.price;
    document.getElementById('productImage').files[0] = product.image;

    addProductForm.style.display = 'block';
    editingIndex = index; // Lưu chỉ số khách hàng đang chỉnh sửa
}

// Hàm xóa sản phẩm
function deleteProduct(index) {
    const confirmDelete = confirm("Bạn có chắc chắn muốn xóa sản phẩm này không?");

    if (confirmDelete) {
        const products = JSON.parse(localStorage.getItem('products')) || [];
        products.splice(index, 1); // Xóa sản phẩm tại chỉ số index
        localStorage.setItem('products', JSON.stringify(products)); // Cập nhật lại localStorage

        // Cập nhật lại danh sách hiển thị
        productList.innerHTML = ''; // Xóa danh sách hiện tại
        loadProducts();
    } else {

    }
}

// Xử lý sự kiện submit form
addProductForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const productName = document.getElementById('productName').value;
    const manufacturer = document.getElementById('manufacturer').value;
    const quantity = document.getElementById('quantity').value;
    const price = document.getElementById('price').value;
    const productImageInput = document.getElementById('productImage');
    const image = productImageInput.files.length > 0 ? productImageInput.files[0] : null;

    // Tạo một hàm để chuyển đổi file hình ảnh thành base64
    const reader = new FileReader();
    reader.onloadend = function () {
        const product = {
            name: productName,
            manufacturer: manufacturer,
            quantity: quantity,
            price: price,
            image: reader.result // Lưu hình ảnh dưới dạng base64
        };

        const products = JSON.parse(localStorage.getItem('products')) || [];

        if (editingIndex !== null) {
            // Cập nhật thông tin sản phẩm
            alert('Sửa thành công!');
            products[editingIndex] = product;
            editingIndex = null; // Reset chỉ số sau khi cập nhật
            document.getElementById('productName').value = "";
            document.getElementById('manufacturer').value = "";
            document.getElementById('quantity').value = "";
            document.getElementById('price').value = "";
            document.getElementById('productImage').value = "";
            addProductForm.style.display = 'none';
        } else {
            // Lưu sản phẩm mới vào localStorage
            products.push(product);
            alert('Thêm thành công!');
            document.getElementById('productName').value = "";
            document.getElementById('manufacturer').value = "";
            document.getElementById('quantity').value = "";
            document.getElementById('price').value = "";
            document.getElementById('productImage').value = "";
        }

        localStorage.setItem('products', JSON.stringify(products));

        // Cập nhật lại danh sách hiển thị
        productList.innerHTML = ''; // Xóa danh sách hiện tại
        loadProducts(); // Tải lại danh sách
    };

    if (image) {
        reader.readAsDataURL(image); // Đọc file hình ảnh dưới dạng base64
    } else {
        // Nếu không có hình ảnh, tạo đối tượng sản phẩm mà không có hình ảnh
        const product = {
            name: productName,
            manufacturer: manufacturer,
            quantity: quantity,
            price: price,
            image: ''
        };
        const products = JSON.parse(localStorage.getItem('products')) || [];
        if (editingIndex !== null) {
            alert('Sửa thành công!');
            products[editingIndex] = product;
            editingIndex = null;
        } else {
            products.push(product);
            alert('Thêm thành công!');
        }
        localStorage.setItem('products', JSON.stringify(products));
        productList.innerHTML = '';
        loadProducts();
    }
});

// Nút hủy
const cancelButton = document.getElementById('cancel-btn');
cancelButton.addEventListener('click', function () {
    addProductForm.style.display = 'none';
});

// Tải danh sách khách hàng khi trang được tải
loadProducts();

//Hàm tìm kiếm sản phẩm
const searchInput = document.getElementById('search-input');

searchInput.addEventListener('input', searchProducts);

function searchProducts() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const products = JSON.parse(localStorage.getItem('products')) || [];

    const filteredProducts = products.filter(product => {
        const name = product.name.toLowerCase();
        const manufacturer = product.manufacturer.toLowerCase();
        const price = product.price.toLowerCase();

        return name.includes(searchTerm) || manufacturer.includes(searchTerm) || price.includes(searchTerm);
    });

    productList.innerHTML = ''; // Xóa danh sách hiện tại

    filteredProducts.forEach((product, index) => {
        addProductToList(product, index);
    });
}