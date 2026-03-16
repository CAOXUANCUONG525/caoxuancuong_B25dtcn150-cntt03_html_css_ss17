//Bài 1: Lưu và hiển thị tên người dùng

// 1. Khi người dùng nhập tên và bấm nút "Lưu tên":

// · Lấy giá trị trong input
let inputName=document.getElementById("inputField");
let saveButton=document.getElementById("saveButton");
saveButton.addEventListener("click", function(){
    let name = inputName.value;
// o Lưu giá trị đó vào localStorage với key là "userName"
    localStorage.setItem("userName", name);
// · Hiển thị ngay dòng chữ: Xin chào, [tên]! (thay [tên] bằng giá trị vừa nhập)
    let greeting = document.getElementById("greeting");// o Cập nhật nội dung của phần tử có id "greeting" để hiển thị lời chào
    greeting.textContent = "Xin chào, " + name + "!";// o Xóa giá trị trong input sau khi lưu
    inputName.value = "";
});

