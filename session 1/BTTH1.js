// khai báo các biến cần thiết
let bookName = "lập trình FE và Javascript";  //tên sách
let authorName = "Nguyễn Văn Nam"//tên tác giả
let publish = 2023;
let price = 1500000;
let quantity = 10;
// Xây dựng các chức năng theo yêu cầu

// Chuẩn hóa dữ liệu:
//- Tên sách: Loại bỏ khoảng trắng thừa ở 2 đầu (trim) và chuyển tất cả thành chữ in hoa.
console.log("Tên sách sau khi chuyển hoá: ", bookName.trim().toUpperCase());
//- Tên tác giả: Chuyển thành chữ in hoa.
console.log("Tên tác giả sau khi chuyển hoá: ", authorName.toUpperCase());


// Tạo mã định danh (Book ID):
// - Mã sách được tạo tự động theo công thức: 3 ký tự đầu của Tên tác giả + Năm xuất bản + một số ngẫu nhiên từ 1 đến 1000.
console.log("3 ký tự đầu của tên tác giả: ", authorName.slice(0,3));
console.log("Năm xuất bản: ", publish);
console.log("SỐ ngẫu nhiên từ 1 đến 1000: ", Math.ceil(Math.random() * 1000 ));
// - Ví dụ: Tác giả "NGUYEN VAN A", năm "2020", số ngẫu nhiên "123" -> Mã sách: "NGU2020-123"


let bookID = `${authorName.slice(0,3)}-${publish}-${Math.ceil(Math.random() *1000)}`;
console.log("Mã sách ngẫu nhiên là: ", bookID);

// Tính toán số liệu:
// - Tuổi của sách: Tính xem sách đã xuất bản được bao nhiêu năm (Lấy năm hiện tại là 2026 trừ đi Năm xuất bản).
//lấy ra năm hiện tại
let year = new Date().getFullYear();
let month = new Date().getMonth();
let day = new Date().getDay();
let hour = new Date().getHours();
let minute = new Date().getMinutes();
let second = new Date().getSeconds();
let milliSecond = new Date().getMilliseconds();
console.log("YearL ", year)
// tuổi cảu sách
let bookAge = year - publish;
console.log("tuổi cảu sách: ", bookAge)


// tổng giá trị 
let totalPrice = price * quantity;
console.log("Tổng số tiền: ",totalPrice);
// - Tổng giá trị nhập kho: Giá tiền x Số lượng.

// In ra
console.log(`
    --- PHIẾU NHẬP KHO ---

Mã sách: ${bookID}

Tên sách: ${bookName.toUpperCase().trim()}

Tác giả: ${authorName.toUpperCase()}

Năm xuất bản: ${publish}

Tuổi sách:${bookAge}

Tổng giá trị: ${totalPrice}

Ngăn kệ gợi ý: 
`)