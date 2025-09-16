const categoryList = document.getElementById('categoryList');
const addCategoryForm = document.getElementById('add-category-form');
const addCategoryButton = document.getElementById('addCategoryButton');
let editingIndex = null; // Biến để lưu chỉ số danh mục đang chỉnh sửa

// Tải danh sách danh mục từ localStorage
function loadCategories() {
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    categoryList.innerHTML = ''; // Xóa danh sách hiện tại
    categories.forEach((category, index) => {
        addCategoryToList(category, index);
    });
}

// Thêm danh mục vào danh sách
function addCategoryToList(category, index) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${category.name}</td>
        <td>${category.describe}</td>
        <td>
            <button class="edit-btn" title="Sửa"><i class="las la-pen"></i></button>
            <button class="delete-btn" title="Xóa"><i class="las la-trash-alt"></i></button>
        </td>
    `;
    row.querySelector('.edit-btn').addEventListener('click', () => editCategory(index));
    row.querySelector('.delete-btn').addEventListener('click', () => deleteCategory(index)); // Thêm sự kiện xóa
    categoryList.appendChild(row);
}

// Hiển thị form thêm danh mục
addCategoryButton.addEventListener('click', function () {
    addCategoryForm.style.display = 'block';
    document.getElementById('categoryName').value = "";
    document.getElementById('describe').value = "";
});

// Chỉnh sửa thông tin danh mục
function editCategory(index) {
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    const category = categories[index];

    document.getElementById('categoryName').value = category.name;
    document.getElementById('describe').value = category.describe;
    addCategoryForm.style.display = 'block';
    editingIndex = index; // Lưu chỉ số danh mục đang chỉnh sửa
}

// Hàm xóa danh mục
function deleteCategory(index) {
    const confirmDelete = confirm("Bạn có chắc chắn muốn xóa danh mục này không?");

    if (confirmDelete) {
        const categories = JSON.parse(localStorage.getItem('categories')) || [];
        categories.splice(index, 1); // Xóa danh mục tại chỉ số index
        localStorage.setItem('categories', JSON.stringify(categories)); // Cập nhật lại localStorage

        // Cập nhật lại danh sách hiển thị
        categoryList.innerHTML = ''; // Xóa danh sách hiện tại
        loadCategories();
    } else {

    }
}

// Xử lý sự kiện submit form
addCategoryForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const categoryName = document.getElementById('categoryName').value;
    const describe = document.getElementById('describe').value;
    const category = {
        name: categoryName,
        describe: describe,
    };

    const categories = JSON.parse(localStorage.getItem('categories')) || [];

    if (editingIndex !== null) {
        // Cập nhật thông tin danh mục
        alert('Sửa thành công!')
        categories[editingIndex] = category;
        editingIndex = null; // Reset chỉ số sau khi cập nhật
        addCategoryForm.style.display = 'none';
        document.getElementById('categoryName').value = "";
        document.getElementById('describe').value = "";

        
    } else {
        // Lưu danh mục mới vào localStorage
        categories.push(category);
        alert('Thêm thành công!')
        addCategoryForm.style.display = 'none';
        document.getElementById('categoryName').value = "";
        document.getElementById('describe').value = "";
    }

    localStorage.setItem('categories', JSON.stringify(categories));

    // Cập nhật lại danh sách hiển thị
    categoryList.innerHTML = ''; // Xóa danh sách hiện tại
    loadCategories(); // Tải lại danh sách
});

// Nút hủy
const cancelButton = document.getElementById('cancel-btn');
cancelButton.addEventListener('click', function () {
    addCategoryForm.style.display = 'none';
});

// Tải danh sách khách hàng khi trang được tải
loadCategories();

//Hàm tìm kiếm danh mục
const searchInput = document.getElementById('search-input');

searchInput.addEventListener('input', searchCategories);

function searchCategories() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const categories = JSON.parse(localStorage.getItem('categories')) || [];

    const filteredCategories = categories.filter(category => {
        const categoryName = category.name.toLowerCase();
        const describe = category.describe.toLowerCase();

        return categoryName.includes(searchTerm) || describe.includes(searchTerm);
    });

    categoryList.innerHTML = ''; // Xóa danh sách hiện tại

    filteredCategories.forEach((category, index) => {
        addCategoryToList(category, index);
    });
}