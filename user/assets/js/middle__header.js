var n = 4; // Tổng số hình ảnh: 4
var current = 1; // Hình ảnh hiện tại đang hiển thị

function auto_ShowImg() {
  if (current < n) {
    current += 1;
  } else {
    current = 1;
  }

  $("#id-img-adv").fadeOut(500, function() {
    $(this).attr("src", "./assets/img/adv" + current + ".jpg");
    $(this).fadeIn(500);
  });
}

// Gọi hàm auto_ShowImg() mỗi 3 giây để tự động chuyển đổi hình ảnh
setInterval(auto_ShowImg, 3000);
function next_Img() {
    if (current == 2)
        current =1
    else
        current++;
    $("#id-img-adv").animate({ opacity: 0 }, 500, function () {
        $(this).attr("src", "./assets/img/adv" + current + ".jpg");
    }).animate({ opacity: 1 }, 500);
}

function back_Img() {
    if (current == 1)
        current =2
    else
        current--;
    $("#id-img-adv").animate({ opacity: 0 }, 500, function () {
        $(this).attr("src", "./assets/img/adv" + current + ".jpg");
    }).animate({ opacity: 1 }, 500);
}

