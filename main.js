let emailAdmin = "fulanodetal@gmail.com";
let senhaAdmin = "486153";

function TesteLogin() {
  let email = document.getElementById("email").value;
  let senha = document.getElementById("senha").value;

  if (email === emailAdmin && senha === senhaAdmin) {
    alert(`Login correto. Você será redirecionado.`);
  } else {
    alert(`E-mail ou senha incorretos. Recarregue a página e tente novamente`);
  }
}
