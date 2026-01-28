// Cách khai báo biến: var (trước năm 2015 đến nay), let, const (từ năm 2025 đến nay)
// Các kiểu đặt tên biến: camel case (userName), snake case (user_name), pascal case (UserName)
// 1. Từ khóa var
var userName = "Nguyễn Văn A";

console.log("Giá trị của userName: ", userName);

// 1.1 Tiêu chí khai báo lại (có)
var userName = "Lê Văn B";
console.log("Giá trị của userName sau khi khai báo lại: ", userName);

// 1.2 Tiêu chí gán lại giá trị
userName = "Nguyễn Văn C";
console.log("Giá trị của username sau khi gán lại: ", userName);

// 1.3 Phạm vi của biến (global - toàn cục)

// 1.4 Cơ chế hosting - Có thể sử dụng biến trước khi khai báo
age = 10;
console.log("age: ", age); // sử dụng

var age = 20;

// 2. Từ khóa let
let address = "Thanh Xuân, Hà Nội";
console.log("Giá trị của biến address = ", address);

// 2.1 Khai báo lại (không)
// let address "ncnc";

// 2.2 Gán lại giá trị (có)
address = "Cầu Giấy, Hà Nội";
console.log("Giá trị của address sau khi gán lại: ", address);

// 2.3 Phạm vi của biến (block)

// 2.4 Cơ chế hosting (có tuy nhiên biến được lưu trữ trong TDZ - vùng chứa tạm thời)
// console.log("email: ", email);
// let email = "nva@gmail.com";

// 3. Từ khóa const
const gender = "Nam";

// 3.1 Khai báo lại (không)

// 3.2 Gán lại giá trị (không)

// 3.3 Phạm vi của biến (block) {}

// 3.4 Tương tự như let - cơ chế hosting

// Các kiểu dữ liệu cơ bản trong js
// number, string, boolean, null, undefined, NaN (not a number)

let fristNumber = 20;
let secondNumber = 30;

console.log(
  fristNumber + " + " + secondNumber + " = ",
  fristNumber + secondNumber,
);
console.log(
  fristNumber + " + " + secondNumber + " = ",
  fristNumber + secondNumber,
);
console.log(
  fristNumber + " + " + secondNumber + " = ",
  fristNumber + secondNumber,
);
console.log(
  fristNumber + " + " + secondNumber + " = ",
  fristNumber + secondNumber,
);

// 2. Kiểu dữ liệu chuỗi
let positionName = "   Giám đốc   ";
let departmentName = "Marketing";

// Out put: Vị trí: Giám đốc - Phòng ban: Marketing
console.log("Vị trí: " + positionName + " - " + "Phòng ban: " + departmentName);

//lấy ra chiều dài của 1 chuỗi
console.log("Chiều dài của Phòng marketing: ", departmentName.length);

// Template string: Kí tự ``
console.log(
  `Vị trí: ${positionName.trim()} - Phòng ban: ${departmentName.toLowerCase()}`,
);

// 3. Kiểu dữ liệu boolean (t/f)

// 4. Kiểu dữ liệu null (được sử dụng khi 1 biến được khai báo nhưng chưa xác định được giá trị của nó là gì, nên gán là null)

// 5. Kiểu dữ liệu undefined (được sd khi 1 biến được khai báo nhưng chưa được gán giá trị)
let email;
console.log("Email: ", email);

// 6. Kiểu dữ liệu NaN (Not a Number)
console.log("Result: ", 10 / "abc");

// Nhập dữ liệu (Lấy dl từ người dùng)
// let phoneNumber = prompt("Vui lòng nhập số điện thoại");

// console.log("phoneNumber: ", typeof phoneNumber);

// Xuất dữ liệu theo dạng hôp thoại
// alert("Xin chào các bạn !");

// Lấy xác nhận từ người dùng
// let isConfirm = confirm("Bạn có chắc chắn muốn đăng xuất không?");

// console.log("isConfirm: ", isConfirm);

// Chuyển đổi dữ liệu tường minh
let thirdNumber = 20;
console.log("Kiểu dữ liệu: ", thirdNumber.toString());

// Chuyển đổi từ chuỗi sang số
let numberString = "1234";
console.log("Kết quả sai khi chuyển đổi: ", +numberString);

// Chuyển đổi từ một giá trị cụ thể sang boolean
console.log("Kết quả sau khi chuyển đổi: ", Boolean(1)); // t
console.log("Kết quả sau khi chuyển đổi: ", Boolean(0));
console.log("Kết quả sau khi chuyển đổi: ", Boolean(""));
console.log("Kết quả sau khi chuyển đổi: ", Boolean(null));
console.log("Kết quả sau khi chuyển đổi: ", Boolean(undefined));
console.log("Kết quả sau khi chuyển đổi: ", Boolean(NaN));
console.log("Kết quả sau khi chuyển đổi: ", Boolean(false));

// Đối tượng math
console.log("PI: ", Math.PI);
console.log("Số random: ", Math.random());
console.log("Làm tròn trên: ", Math.ceil(2.1));
console.log("Làm tròn trên: ", Math.floor(2.9));
console.log("Làm tròn trên: ", Math.round(2.5));
