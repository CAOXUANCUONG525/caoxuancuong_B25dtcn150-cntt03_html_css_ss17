
let visitCount = localStorage.getItem("visitCount");
    if (!visitCount) {
        visitCount = 1;
    } else {
        visitCount = parseInt(visitCount) + 1;
    }
localStorage.setItem("visitCount", visitCount);
let visitCountElement = document.querySelector("p");
visitCountElement.textContent = "Bạn đã truy cập trang này " + visitCount + " lần";
//34578

