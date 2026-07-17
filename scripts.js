const list = document.querySelector("ul");
const showAll = document.querySelector(".show-all");
const mapAll = document.querySelector(".map-all");
const reduAll = document.querySelector(".somar-all")
const filVegan = document.querySelector(".filtrar-veganos")

function formatCurrency(value){
    const newvalue = value.toLocaleString('pt-br', {
        style: 'currency',
        currency: 'BRL',
    })

    return newvalue
}

function ButtonshowAll(itensArray) {
 let myList = "";

  itensArray.forEach((product) => {
    myList += `
           <li>
            <img src=${product.src}>
            <p>${product.name}</p>
            <p class="item-price"> ${formatCurrency(product.price)}</p>
           </li> `;
  });

  list.innerHTML = myList;
}



function mapItens() {
    const newPrice = menuOptions.map( (product) => ({
       ...product,
        price:  `${formatCurrency(product.price * 0.9)} 
        <br> 10% de desconto` ,  
         //o valor final do produto, não quanto foi descontado
         
    }))
    console.log(menuOptions)
    console.log(newPrice)

    ButtonshowAll(newPrice)
}



function somaTotal() {

    
    const priceAll = menuOptions.reduce((acc, curr) => acc + curr.price, 0);

    list.innerHTML = `
        <li> 
          <img src="assets/all.jpg" alt="">
            <p>O valor total de  todos os itens é </p> 
            <p class="item-price"> ${formatCurrency(priceAll)}</p>
        </li>
    
    `
}


function somenteVegano() {

    const productVegano = menuOptions.filter((i) => i.vegan)
     
    ButtonshowAll(productVegano)
}


showAll.addEventListener("click", () => ButtonshowAll(menuOptions));
mapAll.addEventListener("click", mapItens);
reduAll.addEventListener("click", somaTotal);
filVegan.addEventListener("click", somenteVegano)


