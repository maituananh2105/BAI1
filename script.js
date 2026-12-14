// 1. Danh sách món ăn (mỗi món gồm: tên, loại, giá, hình)
var danhSach = [
  { ten: "Phở bò",          loai: "Món chính", gia: 55000, hinh: "🍜" },
  { ten: "Cơm tấm sườn",    loai: "Món chính", gia: 50000, hinh: "🍚" },
  { ten: "Bún chả",         loai: "Món chính", gia: 52000, hinh: "🍲" },
  { ten: "Bánh mì thịt",    loai: "Ăn vặt",    gia: 25000, hinh: "🥖" },
  { ten: "Gỏi cuốn",        loai: "Ăn vặt",    gia: 30000, hinh: "🥗" },
  { ten: "Chả giò",         loai: "Ăn vặt",    gia: 35000, hinh: "🍤" },
  { ten: "Trà đào",         loai: "Đồ uống",   gia: 32000, hinh: "🍑" },
  { ten: "Cà phê sữa",      loai: "Đồ uống",   gia: 22000, hinh: "☕" },
  { ten: "Nước mía",        loai: "Đồ uống",   gia: 18000, hinh: "🥤" }
];

// 2. Giỏ hàng: ban đầu là mảng rỗng
var gioHang = [];

// 3. Hiển thị danh sách món (có tìm kiếm và lọc)
function hienThiMon() {
  var tuKhoa = document.getElementById("oTimKiem").value.toLowerCase();
  var loaiChon = document.getElementById("oLoc").value;
  var html = "";

  for (var i = 0; i < danhSach.length; i++) {
    var mon = danhSach[i];

    // kiểm tra món có phù hợp với ô tìm kiếm và ô lọc không
    var dungTen = mon.ten.toLowerCase().indexOf(tuKhoa) != -1;
    var dungLoai = (loaiChon == "Tất cả") || (mon.loai == loaiChon);

    if (dungTen && dungLoai) {
      html += '<div class="mon">';
      html += '<div class="anh">' + mon.hinh + '</div>';
      html += '<h3>' + mon.ten + '</h3>';
      html += '<p>' + mon.loai + '</p>';
      html += '<p class="gia">' + mon.gia + 'đ</p>';
      html += '<button onclick="themVaoGio(' + i + ')">Thêm vào giỏ</button>';
      html += '</div>';
    }
  }

  if (html == "") {
    html = "<p>Không tìm thấy món nào.</p>";
  }
  document.getElementById("danhSachMon").innerHTML = html;
}

// 4. Thêm món vào giỏ
function themVaoGio(viTri) {
  var mon = danhSach[viTri];

  // nếu món đã có trong giỏ thì tăng số lượng
  for (var i = 0; i < gioHang.length; i++) {
    if (gioHang[i].ten == mon.ten) {
      gioHang[i].soLuong = gioHang[i].soLuong + 1;
      hienThiGio();
      return;
    }
  }

  // nếu chưa có thì thêm mới
  gioHang.push({ ten: mon.ten, gia: mon.gia, soLuong: 1 });
  hienThiGio();
}

// 5. Hiển thị giỏ hàng và tính tổng tiền
function hienThiGio() {
  var html = "";
  var tong = 0;

  if (gioHang.length == 0) {
    html = "<p>Chưa có món nào.</p>";
  }

  for (var i = 0; i < gioHang.length; i++) {
    var item = gioHang[i];
    var thanhTien = item.gia * item.soLuong;
    tong = tong + thanhTien;

    html += '<div class="dong-gio">';
    html += item.ten + ' - ' + thanhTien + 'đ<br>';
    html += '<button onclick="giam(' + i + ')">-</button> ';
    html += item.soLuong;
    html += ' <button onclick="tang(' + i + ')">+</button> ';
    html += '<button onclick="xoaMon(' + i + ')">Xóa</button>';
    html += '</div>';
  }

  document.getElementById("noiDungGio").innerHTML = html;
  document.getElementById("tongTien").innerHTML = tong;
}

// 6. Tăng, giảm, xóa
function tang(viTri) {
  gioHang[viTri].soLuong = gioHang[viTri].soLuong + 1;
  hienThiGio();
}

function giam(viTri) {
  gioHang[viTri].soLuong = gioHang[viTri].soLuong - 1;
  if (gioHang[viTri].soLuong == 0) {
    gioHang.splice(viTri, 1);   // bớt về 0 thì xóa món khỏi giỏ
  }
  hienThiGio();
}

function xoaMon(viTri) {
  gioHang.splice(viTri, 1);
  hienThiGio();
}

function xoaGio() {
  gioHang = [];
  hienThiGio();
}

// 7. Chạy khi mở trang
hienThiMon();
hienThiGio();
