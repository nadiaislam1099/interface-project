function loginUser() {

    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    var savedEmail = localStorage.getItem("email");
    var savedPassword = localStorage.getItem("password");

    if (email == "") {

        document.getElementById("loginMsg").innerHTML =
            "Please enter email!";

    } else if (password == "") {

        document.getElementById("loginMsg").innerHTML =
            "Please enter password!";

    } else if (email != savedEmail) {

        document.getElementById("loginMsg").innerHTML =
            "Wrong email or password";

    } else if (password != savedPassword) {

        document.getElementById("loginMsg").innerHTML =
            "Wrong email or password!";

    } else {

        document.getElementById("login").style.display = "none";
        document.getElementById("register").style.display = "none";
        document.getElementById("info").style.display = "block";

        document.getElementById("loginMsg").innerHTML = "";
    }
}


function showRegister() {

    document.getElementById("login").style.display = "none";
    document.getElementById("register").style.display = "block";

    document.getElementById("loginMsg").innerHTML = "";
}


function showLogin() {

    document.getElementById("register").style.display = "none";
    document.getElementById("login").style.display = "block";

    document.getElementById("registerMsg").innerHTML = "";
}


function createAccount() {

    var name = document.getElementById("newName").value;
    var email = document.getElementById("newEmail").value;
    var password = document.getElementById("newPassword").value;
    var confirmPassword =
        document.getElementById("confirmPassword").value;


    if (name == "" || email == "" || password == "" || confirmPassword == "") {

        document.getElementById("registerMsg").innerHTML =
            "Please fill all fields!";

    } else if (password != confirmPassword) {

        document.getElementById("registerMsg").innerHTML =
            "Passwords do not match!";

    } else {

        localStorage.setItem("name", name);
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);

        document.getElementById("registerMsg").innerHTML =
            "✓ Account Created Successfully!";

        document.getElementById("newName").value = "";
        document.getElementById("newEmail").value = "";
        document.getElementById("newPassword").value = "";
        document.getElementById("confirmPassword").value = "";

        setTimeout(function() {
            showLogin();
        }, 800);
    }
}


function saveInfo() {

    var name = document.getElementById("name").value;
    var phone = document.getElementById("phone").value;
    var address = document.getElementById("address").value;
    var emergency = document.getElementById("emergency").value;


    if (name != "" && phone != "" && address != "" && emergency != "") {

        document.getElementById("saveMsg").innerHTML =
            "✓ Information Saved Successfully!";

    } else {

        document.getElementById("saveMsg").innerHTML =
            "Please fill all fields!";
    }
}