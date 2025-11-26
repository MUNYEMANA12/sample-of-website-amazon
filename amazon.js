
const products=[

    {
      image:'amazon/socks.jpg' ,
      name: 'Black and Gray Athletic Cotton socks-6 pairs',
     rating:{
        stars:'amazon/rating-45.png',
        count:87
     },
     priceCents:1090
    },
    {
      image:'amazon/Basketball.png',
      name:' Intermediate Size Basketball',
      rating:{
        stars:'amazon/rating-45.png',
        count:127
      },
      priceCents:2095
      }  ,
      {
        image:'amazon/shirt.jpg',
        name:'Adults Plain Cotton T-Shirt -2pack',
        rating:{
            stars:'amazon/rating-45.png',
            count:56
        },
        priceCents:799
      }
    
];

let productsHtml = '';
products.forEach((product)=>{

    productsHtml +=`     
     <div class="first">
            <div class="first1">
                <img src="${product.image}">
            </div>

            <div class="tex">
            <p> ${product.name}</p>
            </div>
            <div class="rate">
                <img src="${product.rating.stars}" >
            
            <p class="num"> ${product.rating.count}</p></div>

            <div class="all">
                <p class="price">
                    $${product.priceCents/100}
                </p>
                <select name="select-box" id="" class="select">

                 <option value="1">1</option> 
                 <option value="2">2</option>   
                 <option value="3">3</option>   
                 <option value="4">4</option>   
                 <option value="5">5</option>   
                 <option value="6">6</option>   
                 <option value="7">7</option>   
                 <option value="8">8</option>     
                 <option value="9">9</option>   
                 <option value="10">10</option>   
                </select>

        
            </div>
<p class="you"></p>
            <button class="btn">Add to Cart</button>
        </div>`
})
  document.querySelector('.product').innerHTML =productsHtml;
  document.querySelectorAll('.btn').forEach((button)=>{
    button.addEventListener('click' , ()=>{
const maa= document.getElementById('to');
      const word ='Added';
maa.innerHTML =word
    });
  })


  function btn(){

  
  const  cart = document.getElementById('you');
   
  const word ="Added";
  cart.innerHTML = word

  }