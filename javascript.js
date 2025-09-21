let imegs = document.getElementById('imegs');




let hh = document.getElementById('hh');
let pp = document.getElementById('pp');
//let projectsDom = document.getElementById('projects')



//scroller.window.scrollTo(50)(function(){
 // scroll.style.display="block"

//})
  
  
let bavly = document.getElementById('bavly');
let titel = document.getElementById('titel');



//products

//let product = [
 // { id:1,
 //   titel:'shose item',
  //  size:'large',
 //   imageUrl:'img9.jpg'
 // },
 // { id:2,
  //  titel:'shose item',
  //  size:'smull',
  //  imageUrl:'img8.jpg'
//  },
 // { id:3,
  //  titel:'shose item',
  //  size:'xlarge',
  //  imageUrl:'img7.jpg'
  //};
  // { id:4,
   // titel:'shose item',
   // size:'large',
   // imageUrl:'img6.jpg'
  //},
  //{ id:5,
   // titel:'shose item',
    //size:'xlarge',
  //  imageUrl:'img5.jpg'
  //},
//]

//function dropproductUi () {
 // let productUI = product.map( (item) =>{
   // return`
   // <div class="row row-cols-1 row-cols-md-3 g-4">
    //<div class="col">
    //  <div class="card">
    //    <img src="${item.imageUrl}"card-img-top" alt="...">
     //   <div class="card-body">
     //     <h5 ${item.titel}">Card title</h5>
      //    <p class="card-text">This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
        //  <ul>
     //       <li><a href="save.html" id="at"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="25" fill="currentColor" class="bi bi-cart-check-fill" viewBox="0 0 16 16">
       //       <path d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-1.646-7.646-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L8 8.293l2.646-2.647a.5.5 0 0 1 .708.708"/>
       //     </svg></a></li>
       //     <li><a href="love.html" id="at"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="25" fill="currentColor" class="bi bi-bag-heart-fill" viewBox="0 0 16 16">
       //       <path d="M11.5 4v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m0 6.993c1.664-1.711 5.825 1.283 0 5.132-5.825-3.85-1.664-6.843 0-5.132"/>
       //     </svg></a></li>
      //    </ul>
       // </div>
      //</div>
   // </div>
  //  `
 // })

 // projectsDom.innerHTML = productUI;
//}
//dropproductUi ()


let product = [
  
  {
    id : 1 ,
    titel : 'عرض شان ' ,
    imageUrl : 'img1.jpg' ,
    price : '250',
    p : 'عروض شان ديل + شان شامبو + شان كريم' ,
    size :'كل الاحجام'

  },
  {
    id : 2 ,
    titel : "كيرفا" ,
    imageUrl : 'img2.jpg' ,
    price : '300',
    p : 'كيرفا كريم + كيرفا لوسيون +كيرفا غسول +كيرفا بليميش كونترول غسول' ,
    size :'250 m'

  },
  {
    id : 3 ,
    titel : 'starky' ,
    imageUrl : 'img3.jpg' ,
    price : '450',
    p : 'starky hair spray + starky deep brown Color ' ,
    size :'الحجم الكبير'

  },
  {
    id : 4 ,
    titel : 'moist-1' ,
    imageUrl : 'img4.jpg' ,
    price : '150 ',
    p : 'moist-1 cream + moist-1 cleanser + moist-1 body milk + moist-1 cream with Ueea ' ,
    size :'كل الاحجام '

  },
  {
    id : 5 ,
    titel : 'eveline' ,
    imageUrl : 'img5.jpg' ,
    price : '210',
    p : 'serum shot' ,
    size :'large'

  },
  {
    id : 6 ,
    titel : 'eveline' ,
    imageUrl : 'img6.jpg' ,
    price : '200',
    p : 'serum shot + acne' ,
    size :'large'

  },
  {
    id : 7 ,
    titel : 'vichy' ,
    imageUrl : 'img7.jpg' ,
    price : '190',
    p : 'normaderm' ,
    size :'large'

  },
  {
    id : 8 ,
    titel : 'xl' ,
    imageUrl : 'img8.jpg' ,
    price : '110',
    p : 'xl royale oud + xl chocolat' ,
    size :'large'

  },
  
];
 let cardBrandDom = document.getElementById('cardBrandDom');

 let progectusLi =  localStorage.getItem('shopenInIndex') ? JSON.parse(localStorage.getItem('shopenInIndex')) :[];
 function productDom(id){
 for(let i = 0 ; i <  8 ; i++){
  let forloop = product[i];
  progectusLi = [... progectusLi ,forloop];
  localStorage.setItem('shopenInIndex', JSON.stringify(progectusLi))
 
  }}
  productDom();
  
  //function forloop(){

 // let progectusLi =  localStorage.getItem('shopenInIndex') ? JSON.parse(localStorage.getItem('shopenInIndex')) :[];
    //function productDom(id){
    //  let chollone = product.find((item) => item.id);
   //   progectusLi = [... progectusLi , chollone];
   // localStorage.setItem('shopenInIndex', JSON.stringify(progectusLi))
  
   // }}
   // productDom();
 //forloop();


function dropproductUi(){
  let projectsDom = document.getElementById('projects');
let productUI = product.map ((item) =>{
   return` 
    
    <div class="col"  >
    <div class="card">
        <img src="${item.imageUrl}" class="card-img-top" alt="..." loading="lazy">
        <div class="card-body">
          <h5 class="card-title">${item.titel}</h5>
          <p class="card-text">${item.p}</p>
          <h4 class="card-price">${item.price}</h4>
          <h4 class="card-sixe">${item.size}</h4>
         
            <a href="#" onclick="addedToCart(${item.id})" ><svg xmlns="http://www.w3.org/2000/svg" width="30" height="25" fill="currentColor" class="bi bi-cart-check-fill" viewBox="0 0 16 16">
              <path d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-1.646-7.646-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L8 8.293l2.646-2.647a.5.5 0 0 1 .708.708"/>
            </svg></a>
           <a href="#" onclick="loveTocart(${item.id})" ><svg xmlns="http://www.w3.org/2000/svg" width="30" height="25" fill="currentColor" class="bi bi-bag-heart-fill" viewBox="0 0 16 16">
              <path d="M11.5 4v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m0 6.993c1.664-1.711 5.825 1.283 0 5.132-5.825-3.85-1.664-6.843 0-5.132"/>
            </svg></a>
            </div>
          </div>
        </div>
  `
  
  })
  projectsDom.innerHTML = productUI;
} 

dropproductUi();

let countact = document.getElementById('countact');

 // اضافه المشتريات 
 let addedItem = localStorage.getItem('productsIncart') ? JSON.parse(localStorage.getItem('productsIncart')) :[];
function addedToCart(id){
  let choosemItem = product.find((item) => item.id==id);
  let badgeDom = document.getElementById("badge");
  //countact.innerHTML = choosemItem .titel
  //countact.innerHTML = choosemItem;
  addedItem = [...addedItem , choosemItem];
  localStorage.setItem('productsIncart', JSON.stringify(addedItem));
  
  badgeDom.style.display = "block";
  badgeDom.innerHTML = addedItem.length;

}
// localstorageحفظ البيانات في ال
let loveItem = localStorage.getItem('lovengProductitem') ? JSON.parse(localStorage.getItem('lovengProductitem')) :[];
function loveTocart(id){
  let adeItem = product.find((item) => item.id===id);
  loveItem = [...loveItem , adeItem];
  localStorage.setItem('lovengProductitem', JSON.stringify(loveItem))
  let badgeOne = document.getElementById('badgeOne');
  badgeOne.style.display = "block";
  badgeOne.innerHTML = loveItem.length;
}
//let bavly = document.querySelector('.bavly');

 
 //countact.innerHTML = `<p>${ choosemItem.titel}<p>`

 // section.innerHTML += clekdItem.titel;
 // badg.style.display ='block'
 // badg.style.display= 'none'
  //badgDom.innerHTML.length
  

//adedd.onclick = function(){
  //saveng.innerHTML = clekdItem.titel
//}
//function adedengDom()

//حفظ البيانات في ال لوكال استورج علشان يظهروا في البراند

//let progectusLi = localStorage.getItem('prandDom') ? JSON.parse(localStorage.getItem('prandDom')) :[];
//function prand(id){
 // let brandItem = product.find((item) => item.id===id);
 // progectusLi = [... progectusLi , brandItem];
 // localStorage.setItem('prandDom', JSON.stringify( progectusLi))
//}
//prand()

// سكرول للصفحه 

let SCROOL = document.getElementById('SCROOL');

window.onscroll = function(){
  if(scrollY >= 400)
  {
    SCROOL.style.display = "block";
  }else{ SCROOL.style.display = "none"};
  SCROOL.onclick = function(){
    scroll({
      left:0,
      top:0,
      behavior:"smooth"
    })
  }
}