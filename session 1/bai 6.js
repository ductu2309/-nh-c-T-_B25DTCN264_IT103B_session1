let tenSach = prompt('Tên sách');
let soThuTu = +prompt('Số thứ tự của sách trong thư viện');
let tenSach1 = (tenSach.toUpperCase().trim());
console.log('Tên sách gốc:' + ' ' + tenSach );
console.log(`LIB - ${tenSach1} - ${soThuTu}`);