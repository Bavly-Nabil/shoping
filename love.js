//اظهار الايك


function drawCartproductIv(ullproducts = []){
    let cardProductlov = document.getElementById('cardProductlov');
    let productLO = JSON.parse(localStorage.getItem('lovengProductitem')) || ullproducts ;
     
   let productUI = productLO.map((item) => {
   
      return` 
      
      <div class="col" >
      <div class="card">
          <img src="${item.imageUrl}" class="card-img-top" alt="..." loading="lazy">
          <div class="card-body">
            <h5 class="card-title">${item.titel}</h5>
            <p class="card-text">${item.p}</p>
            <h4 class="card-price">${item.price}</h4>
          <h4 class="card-sixe">${item.size}</h4>

            <span><a href="#" onclick="removeItemcart(${item.id})"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="25" fill="currentColor" class="bi bi-x-circle" viewBox="0 0 16 16">
            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
            <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/>
          </svg></a>
          <a href="#"><h3  onclick="orderLin(${item.id})" >اطلب الان</h3></a>
          </span>
          
       
              </div>
            </div>
          </div>
    `
    
    })
    cardProductlov.innerHTML = productUI;
  } 
  drawCartproductIv();

  //حذف المنتاجات

  function removeItemcart (id){
    let lovengProductitem = localStorage.getItem('lovengProductitem');
    if(lovengProductitem){
      let Items = JSON.parse(lovengProductitem);
      let FeltersItems = Items.filter((item) => item.id !== id);
        localStorage.setItem('lovengProductitem' , JSON.stringify(FeltersItems));
        drawCartproductIv(FeltersItems);
    }
  }
  
  let OrderINd = document.getElementById('OrderINd');
  let returnBack = document.getElementById('goingBack');

  //اشتري الان
 //شراء المنتج (نبعت البيانات للصفحه اللي عند صاحب المشروع 
 let onNeame = document.getElementById('onNeame');
 let onNumber = document.getElementById('onNumber');
 let onCount = document.getElementById('onCount');
 let onTel = document.getElementById('onTel');
 let malhozaa = document.getElementById('malhozaa');
 let submit = document.getElementById('submit');


 function orderLin(id){
  cardProductlov.style.display = "none";
  OrderINd.style.display = "block";
  let lovengProductitem = JSON.parse(localStorage.getItem('lovengProductitem')) ||[];
  let orderProductesLove = JSON.parse(localStorage.getItem('orderProductLove'))  ||[];
  let selectedProduct = lovengProductitem.find(item => item.id===id) ;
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
    orderProductesLove.push(newOOrder);
    localStorage.setItem('orderProductLove', JSON.stringify(orderProductesLove));

    



  returnBack.onclick = function(){
    cardProductlov.style.display = "block";
    OrderINd.style.display = "none";
  }
  cleardata();
}}
//نحذف اللي جوه الانبوت
function cleardata(){
  onNeame.value ='';
  onNumber.value ='';
  onCount.value ='';
  onTel.value='';
  malhozaa.value='';
  
}