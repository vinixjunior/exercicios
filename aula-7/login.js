//é um evento que executa uma função somente quando toda a página for carregada
window.onload = function (e) {

    var btnEntrar = document.getElementById("btnEntrar");

    var txtEmail = document.getElementById("txtEmail");

    var txtSenha = document.getElementById("txtSenha");

    txtEmail.focus();


    btnEntrar.onclick = function (e) {

        e.preventDefault();  //para a pagina naõ recarregar automaticamente quando clicar no botão.

        var email = txtEmail.value;
        var senha = txtSenha.value;

        if (email == "") {

            exibirMensagemErro("Campo E-mail obrigatório")

        }
        else if (senha == "") {

            exibirMensagemErro("Campo Senha obrigatório")

        }

        else {
            realizarLogin(email, senha);

        }
    };

    //declarando as funções aqui: 

    function exibirMensagemErro(mensagem) {

        var spnErro = document.getElementById("spnErro");

        spnErro.innerText = mensagem; //para exibir a mensagem.

        spnErro.style.display = "block"; //definir um estilo para o span

        setTimeout(function () {
            spnErro.style.display = "none";
        }, 5000); //serve para esconder depois de alguns segundos
    }

    function realizarLogin(email, senha) {

        alert("O login foi realizado para o usúario: " + email);
    }

}