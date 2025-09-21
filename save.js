//let productsIncart = localStorage.getItem('productsIncart');
//if( productsIncart ){
  //  let items = JSON.parse(productsIncart);
   //drawCartProductsUI(items);

   function drawCartProductsUI( allProducts = []){
    let cardProduct = document.getElementById('cardProduct');
    let product = JSON.parse(localStorage.getItem('productsIncart')) || allProducts;
   let productUI = product.map((item) => {
    
      return` 
      
      <div class="col" >
      <div class="card">
          <img src="${item.imageUrl}" class="card-img-top" alt="..." loading="lazy">
          <div class="card-body">
            <h5 class="card-title">${item.titel}</h5>
            <p class="card-text">${item.p}</p>
            <h4 class="card-price">${item.price}</h4>
            <h4 class="card-sixe">${item.size}</h4>
            
            <span><a href="#" onclick="removeItemformcart(${item.id})"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="25" fill="currentColor" class="bi bi-x-circle" viewBox="0 0 16 16">
            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
            <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/>
          </svg></a>
          <a href="#"><h3  onclick="orderIn(${item.id})" >اطلب الان</h3></a>
          </span>
          
            
              </div>
            </div>
          </div>
    `
    
    })
    cardProduct.innerHTML = productUI;
  } 
  drawCartProductsUI();

//let removOpject = document.getElementById("removOpject")
//function removeDom(id){
//let removOpject = localStorage.clear
//localStorage.removeItem('productsIncart','productUI.id')
//}

function removeItemformcart (id){
  
   let productsIncart = localStorage.getItem('productsIncart');
  if(productsIncart){
    let items = JSON.parse(productsIncart);
   let felteredItems = items.filter((item) => item.id !== id);
      localStorage.setItem('productsIncart',JSON.stringify(felteredItems))
      drawCartProductsUI(felteredItems);
  }

}

//حذف الكل || اشتري الكل

let deletCartd = document.getElementById('deletCartd');
let orderUP = document.getElementById('orderUP');
let order = document.getElementById('order');
let goingBack = document.getElementById('goingBack');


deletCartd.addEventListener('click' , function(){
  localStorage.removeItem('productsIncart')
  drawCartProductsUI();
  
})
//اشتري الان 

     //شراء المنتج (نبعت البيانات للصفحه اللي عند صاحب المشروع 

     let onNeame = document.getElementById('onNeame');
     let onNumber = document.getElementById('onNumber');
     let onCount = document.getElementById('onCount');
     let onTel = document.getElementById('onTel');
     let malhozaa = document.getElementById('malhozaa');
     let submit = document.getElementById('submit');


   
       function orderIn(id){
     
      cardProduct.style.display = "none"
        order.style.display='block';
        
       
       // orderProduct.push(selectedProduct);
       let productsIncart = JSON.parse(localStorage.getItem('productsIncart')) ||[];
       let orderProductes = JSON.parse(localStorage.getItem('orderProduct'))  ||[];
      
      //if(selectedProduct){
       // orderProductes.push(selectedProduct);}
       let selectedProduct = productsIncart.find(item => item.id===id) ;
       submit.onclick = function(){
          let newpro = {
            onNeame:onNeame.value,
            onNumber:onNumber.value,
             onCount: onCount.value,
            onTel: onTel.value,
          // malhozaa : malhozaa.value,

          };
         
           
          //  orderProductes.push(newpro);
            let newOrder = {
              ...selectedProduct , ...newpro
            };
            orderProductes.push(newOrder)

             
          localStorage.setItem('orderProduct', JSON.stringify(orderProductes)); 
         
       
       
         goingBack.onclick = function(){
           cardProduct.style.display = "block"
          order.style.display='none';
         
                 order.style.display='none';
         
// creat Data  للانبوت
          }
          cleardata()
  
  }}
  function cleardata(){
    onNeame.value ='';
    onNumber.value ='';
    onCount.value ='';
    onTel.value='';
  //  malhozaa.value='';
    
  }
 // let productsIncart = JSON.parse(localStorage.getItem('productsIncart'))  ||[];
 //**let orderProductInput = JSON.parse(localStorage.getItem('orderProductInput')) || [];
 //** submit.onclick = function(){
  // let orderProductInput =  productsIncart.find(item => item.id===id);
  //  if(orderProductInput){
     // orderProductInput.push(selectedProduct);
   //** let newpro = {
     //* */ onNeame:onNeame.value,
      // onNumber:onNumber.value,
       // onCount: onCount.value,
      // onTel: onTel.value,};
      //  orderProductInput.push(newpro);
       // localStorage.setItem('orderProductInput', JSON.stringify(orderProductInput));
      
//       localStorage.setItem('orderProductInput', JSON.stringify(orderProductInput));
       
  
//   let finalProductList = [...orderProduct,...orderProductInput];
// localStorage.setItem('allProducts',JSON.stringify(finalProductList));
// let allProducts =localStorage.parse(localStorage.getItem('allProducts')) ||[];
// allProducts.push(selectedProduct);
// allProducts.push(newpro);
// localStorage.setItem('allProducts',JSON.stringify(allProducts));

 // let productsIncart = JSON.parse(localStorage.getItem('productsIncart')) ||[];
//  let orderProduct = JSON.parse(localStorage.getItem('orderProduct'))  ||[];
  //  function orderIn(id){
  // let selectedProduct = productsIncart.find(item => item.id===id);
 //  if(selectedProduct){
   // orderProduct.push(selectedProduct)
 //    localStorage.setItem('orderProduct', JSON.stringify(orderProduct));
  
  

 // orderProduct.push(newpro);
 // localStorage.setItem('orderProductInput', JSON.stringify(newpro))
  
  
 

orderUP.addEventListener('click', function(){
  cardProduct.style.display = "none"
  order.style.display='block';
   goingBack.onclick = function(){
    cardProduct.style.display = "block"
    order.style.display='none';
      }});
