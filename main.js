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
            if (number > 0){
                total += number;
            }
        } 
        let rs = `Tổng các số dương là: ${total}`;
        const showInfo_1 = document.getElementById("showInfo_1");
        showInfo_1.innerHTML = rs;
    }