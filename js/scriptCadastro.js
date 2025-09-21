form.addEventListener("submit",(e) => {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senha =  document.getElementById("senha").value;
    const tel = document.getElementById("contato").value;



fetch("http://localhost:8080/login",{
    method:"POST",
    headers:{"Content-Type": "application/json"},
    body: JSON.stringify({ usuario: usuario, senha: senha, telefone: tel})

})
    .then((res)=>{
        if(!res.ok)throw new Error ("usuario ou senha errada");
        return res.text();
    })
    .then((data) => { // 'data' aqui será a string "true" se o login for bem-sucedido
        
        console.log("Resposta do servidor:", data);

        // Verifica se a resposta do servidor é "true"
        if (data === "true") {
            // --- INÍCIO DA ALTERAÇÃO ---
            
            // Exibe um alerta rápido (opcional)
            alert("Login realizado com sucesso! Redirecionando...");

            // Redireciona para a nova página
            window.location.href = "index.html"; // <-- COLOQUE A URL DA SUA PÁGINA AQUI

            // --- FIM DA ALTERAÇÃO ---
        } else {
            // Se a resposta não for "true", trata como erro
            throw new Error("Resposta inesperada do servidor.");
        }
    })
    .catch((err) => {
        console.error("Erro no login:", err.message);
        alert(err.message); // Exibe "Usuário ou senha inválidos" ou outra mensagem de erro
    });


});
