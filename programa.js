//primeira entrega

let precoUnitario = 20;
let quantidade = 5;

// ENTREGA 2 - Calcule do subtotal

let subtotal = precoUnitario * quantidade;
// ENTREGA 3 - Regra de desconto

let desconto = 0;

if (subtotal > 100) {
    desconto = subtotal * 0.10;
} else {
     desconto = 0;
}

//ENTREGA 4 - Vaalor final
let valorFinal = subtotal - desconto;
let frete = 0;
if (valorFinal > 150) {
    frete = 0;
} else {
 frete= 15;
}
let totalComFrente = valorFinal + frete;

// ENTREGA 5 - Resumo da compra

console.log("==== RESUMO DA COMPRA ====");
console.log("Preco unitario: R$" + precoUnitario. toFixed(2));
console.log("Quantidade: " + quantidade);
console.log("Subtotal: R$ " + subtotal.toFixed(2));
console.log("Desconte: R$ " + desconto.toFixed(2));
console.log("Valor Final R$ " + valorFinal.toFixed(2));
console.log("Frete: R$ " + frete.toFixed(2));
console.log("Total com frete: R$ " + totalComFrente.toFixed(2));





//Desafio - calculo de frete
