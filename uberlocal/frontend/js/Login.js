async function login(){

    const email =
    document.getElementById("email").value;

    const senha =
    document.getElementById("senha").value;

    const resposta =
    await fetch(
        "http://localhost:8080/api/auth/login",
        {
            method:"POST",
            headers:{
                "Content-Type":
                "application/json"
            },
            body:JSON.stringify({
                email,
                senha
            })
        }
    );

    if(resposta.ok){

        const usuario =
        await resposta.json();

        localStorage.setItem(
            "usuario",
            JSON.stringify(usuario)
        );

        if(usuario.tipo === "CLIENTE"){

            window.location =
            "dashboard-cliente.html";
        }

        if(usuario.tipo === "MOTORISTA"){

            window.location =
            "dashboard-motorista.html";
        }

    }else{

        alert(
        "Email ou senha inválidos");
    }
}