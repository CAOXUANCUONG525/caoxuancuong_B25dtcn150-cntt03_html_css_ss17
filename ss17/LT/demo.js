//localStorage : lưu trữ dữ liệu trên trình duyệt
//.setItem : lưu trữ dữ liệu vào localStorage
localStorage.setItem("name", "Cường đẹp trai");
//.getItem :lấy value của key 
let nameBylocal = localStorage.getItem("name");
console.log(nameBylocal );
//.removeItem : xóa key
localStorage.removeItem("name");
//.clear : xóa tất cả key
localStorage.clear();
// cách lưu giá trịn là mảng hoặc object lên localstrorage
let todos = [
    {id: 1, name: "chơi game", status : false},
    {id: 2, name: "Đi học", status : true}
];
// lưu mảng todos vào localStorage
localStorage.setItem("todos", JSON.stringify(todos));
// lấy mảng todos từ localStorage
let todosFromLocal = JSON.parse(localStorage.getItem("todos"));
console.log(todosFromLocal);
//JSON.stringify : chuyển mảng hoặc object thành chuỗi JSON
//JSON.parse : chuyển chuỗi JSON về kiểu dữ liệu mảng hoặc object
