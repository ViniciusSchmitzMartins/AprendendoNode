import createItem from "./services/itens.js";
import * as cartService from "./services/cart.js";

const myCart = [];

console.log("bem vindo ao seu carrinho da shoppe");

const item1 = await createItem("Maquina de barbear", 20.99, 1);
const item2 = await createItem("hotwheels lamborguini", 39.99, 3);

await cartService.adiconarItem(myCart, item1);
await cartService.adiconarItem(myCart, item2);

await cartService.verCarrinho(myCart);

await cartService.removerUmItem(myCart, 0);

//await cartService.excluirItem(myCart, item2.name);

await cartService.calcularTotal(myCart);
