let about = document.getElementById('about');
let elements = document.getElementById('elements');
let cardBrandDom = document.getElementById("cardBrandDom");
let contener = document.getElementById('contener');
let skills = document.getElementById('skills');
evend.addEventListener('click',regester);

function regester(e){
  e.preventDefault();
   elements.style.display="block";
    elements.addEventListener('click', function(){
      elements.style.display="none";
   })
}

//عايزين نعمل لووب يكرر الكود بعد فتره زمنيه معينه
function drawCartProductsUI( allProducts = []){
  
 let productLO = JSON.parse(localStorage.getItem('shopenInIndex')) || allProducts ;
 let productUI = productLO.map((item) => {
  
  return` 
  
 
  <div class="col" >
  <div class="card" >
      <img src="${item.imageUrl}" class="card-img-top" alt="..." loading="lazy">
      <div class="card-body">
        <h5 class="card-title">${item.titel}</h5>
        <p class="card-text">${item.p}</p>
        <h4 class="card-price">${item.price}</h4>
        <h4 class="card-sixe">${item.size}</h4>
        
       <span id="spanLi"> 
        <a href="#" onclick="clearCart(${item.id})"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="25" fill="currentColor" class="bi bi-x-circle" viewBox="0 0 16 16">
            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
            <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/>
          </svg></a>
          <a href="#"><h3  onclick= onORder(${item.id})>اطلب الان</h3></a>
          <a href="#" onclick="(${item.id})" ><svg xmlns="http://www.w3.org/2000/svg" width="30" height="25" fill="currentColor" class="bi bi-bag-heart-fill" viewBox="0 0 16 16">
          <path d="M11.5 4v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m0 6.993c1.664-1.711 5.825 1.283 0 5.132-5.825-3.85-1.664-6.843 0-5.132"/>
        </svg></a>
         </span>
          </div>
        </div>
      </div>
`

})
cardBrandDom.innerHTML = productUI;
} 
drawCartProductsUI();



//حذف المنتاجات في المتصفح 

function clearCart(id){
 let shopenInIndex = localStorage.getItem('shopenInIndex');
 if(shopenInIndex){
   let Items = JSON.parse(shopenInIndex);
   let removeCart = Items.filter((item) => item.id !==id)
   localStorage.setItem('shopenInIndex' , JSON.stringify(removeCart))
   drawCartProductsUI(removeCart);
 }
}

 //اضافه المنتجات الي المتجر

//let indexSaveCart = localStorage.getItem('shopenInIndex') ? JSON.parse(localStorage.getItem('shopenInIndex')) :[];
//function addedIndexToCart(id){
 // let chollone = product.find((item) => item.id===id);
//  indexSaveCart = [...indexSaveCart , chollone];
 // localStorage.setItem('shopenInIndex', JSON.stringify(indexSaveCart))
 
 
 // ;
  

//}


//addIndexToSave

//اشتري الان
 //شراء المنتج (نبعت البيانات للصفحه اللي عند صاحب المشروع 
 let onNeame = document.getElementById('onNeame');
 let onNumber = document.getElementById('onNumber');
 let onCount = document.getElementById('onCount');
 let onTel = document.getElementById('onTel');
 let malhozaa = document.getElementById('malhozaa');
 let submit = document.getElementById('submit');

let order = document.getElementById('order');
let goingBack = document.getElementById('goingBack');


function onORder(id){
  about.style.display = "none";
  contener.style.display = "none";
  cardBrandDom.style.display = "none"
  skills.style.display = "none";
  order.style.display = "block";
  let shopenInIndexitem = JSON.parse(localStorage.getItem('shopenInIndex')) ||[];
  let orderProductesIndex = JSON.parse(localStorage.getItem('orderProductIndex'))  ||[];
  let selectedProduct = shopenInIndexitem.find(item => item.id===id) ;
   submit.onclick = function(){
     let newprOO = {
       onNeame:onNeame.value,
       onNumber:onNumber.value,
        onCount: onCount.value,
       onTel: onTel.value,
       malhozaa : malhozaa.value,

     };
     let newOOrder = {
      ...selectedProduct , ...newprOO
     };
    orderProductesIndex.push(newOOrder);
    localStorage.setItem('orderProductIndex', JSON.stringify(orderProductesIndex));

  goingBack.addEventListener('click' , function(){
    about.style.display = "block";
  contener.style.display = "block";
  cardBrandDom.style.display = "block"
  skills.style.display = "block";
  order.style.display = "none";
  })
  cleardata();

//نحذف اللي جوه الانبوت
function cleardata(){
  onNeame.value ='';
  onNumber.value ='';
  onCount.value ='';
  onTel.value='';
  malhozaa.value='';
  
}
}}

//scroll

let SCroll = document.getElementById('SCroll');
let scroller = document.getElementById('scroller');

 window.onscroll = function(){
  if(scrollY >= 400)
  {
    SCroll.style.display = "block";
  
  }else{
    SCroll.style.display = "none";
  }
 }
 SCroll.onclick = function(){
    scroll({
      left:0,
      top:0,
      behavior:"smooth",
    })

  }

 
  


 