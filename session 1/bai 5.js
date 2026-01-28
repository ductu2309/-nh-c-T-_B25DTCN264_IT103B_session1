let tenSach = prompt('Tên sách');
let namXuatBan = +prompt('Năm xuất bản của sách');
let year = +prompt('Năm hiện tại');
let tuoiSach = year - namXuatBan;
console.log('Sách: ' + ' ' + tenSach);
console.log('Tuổi của sách: ' + ' ' + tuoiSach + ' ' + 'năm');