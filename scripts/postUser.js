const API_URL = "https://6a6316bd1bffb2ffab8bb2c2.mockapi.io/user";

const btnSubmit = document.getElementById("btn-submit");

btnSubmit.addEventListener("click", createUser);

async function createUser() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const name = document.getElementById("name").value.trim();
    const username = document.getElementById("full-name").value.trim();

    const day = document.getElementById("day-select").value;
    const month = document.getElementById("month-select").value;
    const year = document.getElementById("year-select").value;

    const birthday = `${day}/${month}/${year}`;

    if (!email || !password || !name || !username) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    const user = {
        email,
        password,
        name,
        username,
        birthday
    };

    try {

        // Lấy danh sách user
        const getResponse = await fetch(API_URL);

        if (!getResponse.ok) {
            throw new Error("Không kết nối được API");
        }

        const users = await getResponse.json();

        // Kiểm tra email
        const existedUser = users.find(item => item.email === email);

        if (existedUser) {
            alert("Email đã tồn tại!");
            return;
        }

        // Kiểm tra username
        const existedUsername = users.find(item => item.username === username);

        if (existedUsername) {
            alert("Tên người dùng đã tồn tại!");
            return;
        }

        // Thêm user
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        if (!response.ok) {
            throw new Error("Tạo tài khoản thất bại");
        }

        const data = await response.json();

        console.log(data);

        alert("Đăng ký thành công!");

        // Chuyển sang trang Login
        window.location.href = "./index.html";

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}