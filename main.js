//khai báo listNumber rỗng
let listNumber = [];

/**
 * Thu thập các giá trị số người dùng nhập vào Array
 */

const btnAddNumber = document.getElementById("btnAddNumber");

btnAddNumber.onclick = function () {

    const number = document.getElementById("number").value * 1;

    // thêm number vào array listNumber
    listNumber.push(number);
    console.log(listNumber);
    //in các phần tử trong mảng ra ngoài UI
    const showInfoArray = document.getElementById("showInfoArray");
    showInfoArray.innerHTML = listNumber;
};
/**
 * Tính tổng các số dương
 */
function TinhTongSoDuong() {
    let total = 0;
    for (let i = 0; i < listNumber.length; i++) {
        const number = listNumber[i];
        if (number > 0) {
            total += number;
        }
    }
    let rs = `Tổng các số dương là: ${total}`;
    const showInfo_1 = document.getElementById("showInfo_1");
    showInfo_1.innerHTML = rs;
}
/**
 * Đếm số dương
 */

function demSoDuong(){
    let count = 0;
    for (let i = 0; i < listNumber.length; i++) {
        const number = listNumber[i];
        if (number > 0) {
            count++;
        }
    }
    let rs = `Số dương là: ${count}`;
    const showInfo_2 = document.getElementById("showInfo_2");
    showInfo_2.innerHTML = rs;
}