window.onload = function (e) {

    var btnRecuperar = document.getElementById("btnRecuperar");

        var txtEmail = document.getElementById("txtEmail");

    setTimeout(function () {
        txtEmail.focus();
    }, 100);

       btnRecuperar.onclick = function (e) {


        e.preventDefault();


        var email = txtEmail.value;


        if (email == "") {

            exibirMensagemErro("Campo E-mail obrigatório");

        }

        else {
            realizarRecuperacao(email);
        }
    };

    function exibirMensagemErro(mensagem) {

        var spnErro = document.getElementById("spnErro");

        spnErro.innerText = (mensagem);

        spnErro.style.display = "block";

        setTimeout(function () {
            spnErro.style.display = "none";
        }, 5000);
    }

    function realizarRecuperacao(email) {

        // WARNING: For POST requests, body is set to null by browsers.
        var data = JSON.stringify({
            "email": email
        });

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var result = JSON.parse(this.responseText);

                if (result.sucesso) {
                    var exibirMensagemSucesso = ("E-mail de recuperação de senha enviado com sucesso.");
                    alert(exibirMensagemSucesso);
                }
                else {
                    exibirMensagemErro(result.mensagem);
                }
            }
        });

        xhr.open("POST", "https://localhost:44315/api/usuario/esqueceuSenha");
        xhr.setRequestHeader("Content-Type", "application/json");

        xhr.send(data);
    }
}