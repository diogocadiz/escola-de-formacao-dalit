// Cadastros
function cadastroOK() {

    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    if (!nome || !telefone || !email || !senha) {
        Swal.fire({
            title: "Campos obrigatórios!",
            text: "Por favor, preencha todos os campos antes de cadastrar.",
            icon: "warning",
            confirmButtonColor: "#d33"
        });
        return;
    }

    Swal.fire({
        title: "Cadastro realizado com sucesso!",
        text: "Clique no Botão para Home",
        icon: "success",
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6"
    }).then((result) => {
        if (result.isConfirmed) {
           document.querySelector('form').reset();
        }
    });
}

// Edição
function editarOK() {

    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    if (!nome || !telefone || !email || !senha) {
        Swal.fire({
            title: "Campos obrigatórios!",
            text: "Por favor, preencha todos os campos antes de cadastrar.",
            icon: "warning",
            confirmButtonColor: "#d33"
        });
        return;
    }

    Swal.fire({
        title: "Edição realizada com sucesso!",
        text: "Clique no Botão para Home",
        icon: "success",
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6"
    }).then((result) => {
        if (result.isConfirmed) {
           document.querySelector('form').reset();
        }
    });
}

// Excluir
function excluirOK() {

    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    if (!nome || !telefone || !email || !senha) {
        Swal.fire({
            title: "Campos obrigatórios!",
            text: "Por favor, preencha todos os campos antes de cadastrar.",
            icon: "warning",
            confirmButtonColor: "#d33"
        });
        return;
    }

    Swal.fire({
        title: "Exclusão realizada com sucesso!",
        text: "Clique no Botão para Home",
        icon: "success",
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6"
    }).then((result) => {
        if (result.isConfirmed) {
           document.querySelector('form').reset();
        }
    });
}

// Login
function login() {
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    if (!email || !senha) {
        Swal.fire({
            title: "Campos obrigatórios!",
            text: "Por favor, preencha todos os campos.",
            icon: "warning",
            confirmButtonColor: "#d33"
        });
        return;
    }

    if (email === "admin@admin.com" && senha === "123456") {
        Swal.fire({
            title: "Login realizado com sucesso!",
            text: "Clique no Botão para entrar",
            icon: "success",
            confirmButtonText: "OK",
            confirmButtonColor: "#3085d6"
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = "index.html";
            }
        });
    } else {
        Swal.fire({
            title: "Erro de Autenticação",
            text: "E-mail ou senha incorretos.",
            icon: "error",
            confirmButtonColor: "#d33"
        });
    }
}

// Importar página HTML para dentro do Sweet Alert
function abrirSobre(event) {
    event.preventDefault();
    fetch('sobre.html')
        .then(response => response.text())
        .then(conteudoHtml => {
            Swal.fire({
                title: 'Sobre Nós',
                html: `<div style="text-align: left; max-height: 400px; overflow-y: auto;">${conteudoHtml}</div>`,
                width: '800px',
                showCloseButton: true,
                confirmButtonText: 'Fechar',
                confirmButtonColor: '#3085d6',
            });
        })
        .catch(err => {
            Swal.fire('Erro', 'Não foi possível carregar o conteúdo.', 'error');
        });
}

// Importar página HTML para dentro do Sweet Alert
function explore(event) {
    event.preventDefault();

    fetch('explore.html')
        .then(response => response.text())
        .then(conteudoHtml => {
            Swal.fire({
                title: 'Explore Nossos Programas',
                html: `<div style="text-align: left; max-height: 400px; overflow-y: auto;">${conteudoHtml}</div>`,
                width: '800px',
                height: '600px',
                showCloseButton: true,
                confirmButtonText: 'Fechar',
                confirmButtonColor: '#3085d6',
            });
        })
        .catch(err => {
            Swal.fire('Erro', 'Não foi possível carregar o conteúdo.', 'error');
        });
}

// Máscara telefone
var telefoneMask = IMask(document.getElementById('telefone'), {
    mask: [
        { mask: '(00) 0000-0000' },
        { mask: '(00) 00000-0000' }
    ]
});

// Máscaramento de CPF e CNPJ
document.addEventListener("DOMContentLoaded", function () {

    var rgElement = document.getElementById('rg');
    if (rgElement) {
        IMask(rgElement, { mask: '00000000-0' });
    }

    var cnpjElement = document.getElementById('cnpj');
    if (cnpjElement) {
        IMask(cnpjElement, { mask: '00.000.000/0000-00' });
    }

    var cpfElement = document.getElementById('cpf');
    if (cpfElement) {
        IMask(cpfElement, { mask: '000.000.000-00' });
    }

});
