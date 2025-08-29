async function CarregarUsurario() {
  try {
    let response = await fetch("https://dog.ceo/api/breeds/image/random");
    let data = await response.json();
    let img = document.getElementById("dogImage");
    img.src = data.message;
  } catch (error) {
    console.log("erro ao buscar os dados:", error);
  }
}
let botao = document.getElementById("btn-dog");
botao.addEventListener("click", CarregarUsurario);

setInterval(CarregarUsurario, 3000);

CarregarUsurario();
