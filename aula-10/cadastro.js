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
            realizarCadastro(nome, sobrenome, email, telefone, senha, genero)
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

    function realizarCadastro(nome, sobrenome, email, telefone, senha, genero) {

        // WARNING: For POST requests, body is set to null by browsers.
        var data = JSON.stringify({
            "nome": nome,
            "sobrenome": sobrenome,
            "email": email,
            "telefone": telefone,
            "senha": senha,
            "genero": genero
        });

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var cadastroResult = JSON.parse(this.responseText);

                if (cadastroResult.sucesso) {

                    alert("Cadastro realizado com sucesso!");
                }

                else {
                    exibirMensagemErro(cadastroResult.mensagem);
                }
            }
        });

        xhr.open("POST", "https://localhost:44315/api/usuario/cadastro");
        xhr.setRequestHeader("Content-Type", "application/json");

        xhr.send(data);

    }
};