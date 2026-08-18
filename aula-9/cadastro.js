window.onload = function (e) {

    const a = (id) => document.getElementById(id);

    var botaoCadastrar = a("btnCadastrar");

    txtNome.focus();

    botaoCadastrar.onclick = function (e) {

        e.preventDefault();


    var nome = a("txtNome").value;

    var sobrenome = a("txtSobrenome").value;

    var email = a("txtEmail").value;

    var telefone = a("txtTelefone").value;

    var genero = a("slcGenero").value;

    var senha = a("txtSenha").value;


        if (nome == "") {

            exibirMensagemErro("Campo Nome obrigatório")
        }


        else if (sobrenome == "") {

            exibirMensagemErro("Campo Sobrenome obrigatório")
        }


        else if (email == "") {

            exibirMensagemErro("Campo E-mail obrigatório")
        }


        else if (telefone == "") {

            exibirMensagemErro("Campo Telefone obrigatório")
        }


        else if (senha == "") {

            exibirMensagemErro("Campo Senha obrigatório")
        }

        else {
            realizarCadastro(nome, sobrenome, email, telefone, senha)
        }
    };

    function exibirMensagemErro(mensagem) {

        var spnErro = a("spnErro");

        spnErro.innerText = mensagem;

        spnErro.style.display = "block";

        setTimeout(function () {
            spnErro.style.display = "none";
        }, 5000);
    }

    function realizarCadastro(nome, sobrenome, email, telefone, senha) {

        alert("O cadastro foi realizado com sucesso");
    }

}