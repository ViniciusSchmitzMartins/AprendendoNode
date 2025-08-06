async function adiconarItem(userCart, item) {
  userCart.push(item);
}

async function calcularTotal(userCart) {
  console.log("pega o total das compras");
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
  console.log(`\nTotal: ${result}`)
}

async function excluirItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);
  if (index != -1) {
    userCart.splice(index, 1);
  }
}

async function removerUmItem(userCart, item) {
  const indexFound = userCart.findIndex((p)=> p.name === item.name) 
  if (indexFound == -1){
    console.log("Item não encontrado")
    return;
  }

  else if (userCart[indexFound].quantity > 1){
    userCart[indexFound].quantity -= 1
    return
  }

  if(userCart[indexFound].quantity == 1){
    userCart.splice(indexFound,1)
    return // para execultar uma regra por vez 
  }
}
// ordenar idem por preços
// fazer filtros

async function ordenacaoPorPreco(userCard, item) {
    
}

async function verCarrinho(userCart) {
  console.log("\nCarrinho da shoppe");
  userCart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - ${item.price} | ${
        item.quantity
      }x | Subtotal = ${item.subtotal()} `
    );
  });
}

export { adiconarItem, calcularTotal, excluirItem, removerUmItem, verCarrinho };
