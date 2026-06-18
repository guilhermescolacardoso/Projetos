async function cadastrar() {

    const usuario = {

        nome:
        document.getElementById("nome").value,

        email:
        document.getElementById("email").value,

        senha:
        document.getElementById("senha").value,

        telefone:
        document.getElementById("telefone").value,

        cidade:
        document.getElementById("cidade").value,

        bairro:
        document.getElementById("bairro").value,

        tipo:
        document.getElementById("tipo").value
    };

    await fetch(
    "http://localhost:8080/api/auth/register",
    {
        method: "POST",
        headers: {
            "Content-Type":
            "application/json"
        },
        body: JSON.stringify(usuario)
    });

    alert("Cadastro realizado!");
}