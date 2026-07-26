const API_URL = "https://6a6316bd1bffb2ffab8bb2c2.mockapi.io/user";

const btnLogin = document.getElementById("btn-login");

btnLogin.addEventListener("click", loginUser);

async function loginUser() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        alert("Vui lòng nhập Email và Mật khẩu!");
        return;
    }

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Không kết nối được API");
        }

        const users = await response.json();

        const currentUser = users.find(user =>
            user.email === email &&
            user.password === password 
        );


        if (!currentUser) {
            alert("Email hoặc mật khẩu không đúng!");
            return;
        }

        localStorage.setItem("user", JSON.stringify(currentUser));

        alert("Đăng nhập thành công!");

        window.location.href = "./homepage.html";

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}