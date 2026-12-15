const list = document.querySelector('ul');
const buttonShowAll = document.querySelector('.show-all');
const buttonMapAll = document.querySelector('.map-all');
const buttonSumAll = document.querySelector('.sum-all');
const buttonFilterAll = document.querySelector('.filter-all');


const formatarMoeda = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
});


function showAll(productsArray) {
    let myLi = '';


    productsArray.forEach(product => {
        myLi = myLi + `


           <li>
                <img src=${product.src}>
                <p>${product.name}</p>
                <p class="item-price">${formatarMoeda.format(product.price)}</p>
           </li>
    `
    })

    list.innerHTML = myLi;
};

function mapAllItems() {
    const newPrices = menuOptions.map((product) => ({
        ...product,
        price: product.price * 0.9,
    }))

    showAll(newPrices);

};


function sumAllItems() {
    const totalValue = menuOptions.reduce((acc, product) => {
        return acc + product.price
    }, 0)

        list.innerHTML = `
           <li>
                <p>O valor total dos produtos é: ${formatarMoeda.format(totalValue)}</p>
           </li>
    
    `

}


function filterAllItems(){
    const filterProducts = menuOptions.filter( product => {
        if(product.vegan === true){
            return true
        } else {
            return false
        }
    })

    showAll(filterProducts);
};





buttonShowAll.addEventListener('click', () => showAll(menuOptions));
buttonMapAll.addEventListener('click', mapAllItems);
buttonSumAll.addEventListener('click', sumAllItems);
buttonFilterAll.addEventListener('click', filterAllItems);