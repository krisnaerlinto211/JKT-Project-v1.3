const categories = ["All","Foods and Drinks","Elektronik","Alat Rumah Tangga","Lainnya"];
const categoriesEl = document.getElementById("categories");

let products = JSON.parse(localStorage.getItem("products")) || [
  {name:"Nasi Goreng",price:12000,category:"Foods and Drinks",merchant:"",merk:"",img:"pic/nasi-goreng.jpeg"},
  {name:"Bakso Urat",price:15000,category:"Foods and Drinks",merchant:"",merk:"",img:"pic/bakso-urat.jpeg"},
  {name:"Nasi Uduk",price:10000,category:"Foods and Drinks",merchant:"",merk:"",img:"pic/nasi-uduk.jpg"},
  {name:"Ayam Geprek",price:13000,category:"Foods and Drinks",merchant:"",merk:"",img:"pic/ayam-geprek.jpg"},
  {name:"Es Teh",price:4000,category:"Foods and Drinks",merchant:"",merk:"",img:"https://via.placeholder.com/"},
  {name:"Jus Mangga",price:8000,category:"Foods and Drinks",merchant:"",merk:"",img:"https://via.placeholder.com/150"},
  {name:"Lampu LED",price:15000,category:"Elektronik",merchant:"",merk:"",img:"pic/lampu-LED.jpg"},
  {name:"Speaker Bluetooth",price:50000,category:"Elektronik",merchant:"",merk:"",img:"pic/speaker-bluetooth.jpg"},
  {name:"Charger HP",price:20000,category:"Elektronik",merchant:"",merk:"",img:"https://via.placeholder.com/150"},
  {name:"Power Bank",price:75000,category:"Elektronik",merchant:"",merk:"",img:"https://via.placeholder.com/150"},
  {name:"Sapu",price:15000,category:"Alat Rumah Tangga",merchant:"",merk:"",img:"https://via.placeholder.com/150"},
  {name:"Alat Pel",price:25000,category:"Alat Rumah Tangga",merchant:"",merk:"",img:"https://via.placeholder.com/150"},
  {name:"Centong Nasi",price:8000,category:"Alat Rumah Tangga",merchant:"",merk:"",img:"https://via.placeholder.com/150"},
  {name:"Ember",price:20000,category:"Alat Rumah Tangga",merchant:"",merk:"",img:"https://via.placeholder.com/150"},
  {name:"Pulpen",price:3000,category:"Lainnya",merchant:"",merk:"",img:"https://via.placeholder.com/150"},
  {name:"Gas Mini",price:18000,category:"Lainnya",merchant:"",merk:"",img:"https://via.placeholder.com/150"}
];

let currentCategory="All";
let cart = JSON.parse(localStorage.getItem("cart")) || [];  
let selected=null;
let quantity=1;

/* Menu Navigasi */
function openMenu(){
  sideMenu.classList.remove("hidden");
  menuOverlay.classList.remove("hidden");
}

function closeMenu(){
  sideMenu.classList.add("hidden");
  menuOverlay.classList.add("hidden");
}

/* CATEGORY */
function renderCategories(){
  categoriesEl.innerHTML="";
  categories.forEach(c=>{
    categoriesEl.innerHTML+=`<div class="cat-btn ${c===currentCategory?'active':''}" onclick="filter('${c}')">${c}</div>`;
  });
}

function filter(c){
  currentCategory=c;
  renderCategories();
  renderProducts();
}

/* PRODUCTS */
function renderProducts(){
  productList.innerHTML="";

  let input = document.getElementById("searchInput");
  let keyword = input ? input.value.toLowerCase() : "";

  let filtered = products.filter(p => {
    let matchCategory = currentCategory === "All" || p.category === currentCategory;
    let matchSearch = p.name.toLowerCase().includes(keyword);
    return matchCategory && matchSearch;
  });

  filtered.forEach((p)=>{
  let realIndex = products.indexOf(p);

  productList.innerHTML += `
    <div class="card fade-in">
      <img src="${p.img}" onclick="openDetail(${realIndex})">
      <div class="name" onclick="openDetail(${realIndex})">${p.name}</div>
      <div class="price">Rp ${p.price}</div>
    </div>
  `;
});
}

/* DETAIL */
function openDetail(i){
  selected = products[i];
  quantity = 1;

  home.classList.add("hidden");
  detail.classList.remove("hidden");
  topSection.style.display = "none";

  d_img.src = selected.img;
  d_name.innerText = selected.name;
  d_category.innerText = selected.category;
  d_price.innerText = selected.price;
  d_merchant.innerText = selected.merchant || "-";
  d_merk.innerText = selected.merk || "-";

  qty.innerText = quantity;
}

function openDetailByName(name){
  const index = products.findIndex(p => p.name === name);
  openDetail(index);
}

/* NAV */
function goBack(){
  detail.classList.add("hidden");
  cartPage.classList.add("hidden");
  purchasePage.classList.add("hidden");
  editPage.classList.add("hidden");
  addPage.classList.add("hidden");
  chatPage.classList.add("hidden");
  connectingPage.classList.add("hidden");

  home.classList.remove("hidden");
  topSection.style.display = "block";

  requestBtn.style.display = "block";

  if(chatActive){
    chatBubble.classList.remove("hidden");
  }else{
    chatBubble.classList.add("hidden");
  }

  renderProducts();
}

/* QTY */
function plus(){quantity++;qty.innerText=quantity;}
function minus(){if(quantity>1){quantity--;qty.innerText=quantity;}}

/* CART */
function addToCart(){
  let existing = cart.find(item => item.name === selected.name);

  if(existing){
    existing.qty += quantity;
  } else {
    cart.push({...selected, qty: quantity});
  }

  cartCount.innerText = cart.reduce((sum, item) => sum + item.qty, 0);
  alert("Added to cart!");

  saveData();
}

/*Cart*/

function openCart(){
  home.classList.add("hidden");
  detail.classList.add("hidden");
  purchasePage.classList.add("hidden");

  cartPage.classList.remove("hidden");
  topSection.style.display = "none";

  renderCart();
}

function renderCart(){
  let total = 0;
  cartItems.innerHTML = "";

  cart.forEach((item,i)=>{

    total += item.price * item.qty;

    cartItems.innerHTML += `
      <div class="cart-item">

        <img src="${item.img}" class="cart-thumb"
             onclick="openCartDetail('${item.name}')">

        <div class="cart-info">

          <div class="cart-name">
            ${item.name}
          </div>

          <div class="cart-price">
            Rp ${item.price.toLocaleString()}
          </div>

          <div class="cart-qty-wrap">
            <button class="qty-btn"
              onclick="cart[${i}].qty > 1 ? cart[${i}].qty-- : cart.splice(${i},1); saveData(); renderCart();">
              -
            </button>

            <span>${item.qty}</span>

            <button class="qty-btn"
              onclick="cart[${i}].qty++; saveData(); renderCart();">
              +
            </button>
          </div>

        </div>

        <button class="delete-btn"
          onclick="cart.splice(${i},1); saveData(); renderCart();">
          🗑️
        </button>

      </div>
    `;
  });

  totalPrice.innerText = total.toLocaleString();

  cartCount.innerText =
    cart.reduce((sum,item)=>sum+item.qty,0);
}

function openCartDetail(name){
  let index = products.findIndex(p => p.name === name);

  if(index !== -1){
    openDetail(index);
  }
}

/* BUY */
function buyNow(){
  home.classList.add("hidden");
  detail.classList.add("hidden");

  purchasePage.classList.remove("hidden");
  topSection.style.display = "none";

  p_name.innerText = selected.name;
  p_qty.innerText = quantity;
  p_total.innerText = selected.price * quantity;
}

  

/* EDIT */
let editIndex = null;

function openEdit(){
  home.classList.add("hidden");
  detail.classList.add("hidden");
  editPage.classList.remove("hidden");
  topSection.style.display = "none";

  editIndex = products.findIndex(p => p.name === selected.name);

  e_name.value = selected.name;
  e_price.value = selected.price;
  e_merchant.value = selected.merchant || "";
  e_merk.value = selected.merk || "";
  e_img.value = selected.img;

  e_category.innerHTML = categories.map(c =>
    `<option ${c===selected.category?"selected":""}>${c}</option>`
  ).join("");
}

function saveEdit(){
  let p = products[editIndex];

  p.name = e_name.value;
  p.price = Number(e_price.value);
  p.category = e_category.value;
  p.merchant = e_merchant.value;
  p.merk = e_merk.value;
  p.img = e_img.value;
  saveData();
  goBack();
}

/* ADD */
function openAdd(){
  home.classList.add("hidden");
  addPage.classList.remove("hidden");
  topSection.style.display = "none";

  a_category.innerHTML = categories.map(c =>
    `<option>${c}</option>`
  ).join("");
}

function saveAdd(){
  let newProduct = {
    name: a_name.value,
    price: Number(a_price.value),
    category: a_category.value,
    merchant: a_merchant.value,
    merk: a_merk.value,
    img: a_img.value || "https://via.placeholder.com/150"
  };

  products.push(newProduct);
  saveData();
  goBack();
}

function checkout(){
  if(cart.length === 0){
    alert("Keranjang kosong!");
    return;
  }

  cartPage.classList.add("hidden");
  purchasePage.classList.remove("hidden");

  topSection.style.display = "none";

  // build order summary
  let total = 0;
  let summary = "";

  cart.forEach(item=>{
    total += item.price * item.qty;
    summary += `${item.name} x${item.qty}\n`;
  });

  p_name.innerText = summary;
  p_qty.innerText = cart.reduce((sum, item)=> sum + item.qty, 0);
  p_total.innerText = total;

  cart = [];
  saveData();
  cartCount.innerText = 0;
}

function startRequest(){
  requestBtn.style.display = "none";

  home.classList.add("hidden");
  topSection.style.display = "none";

  connectingPage.classList.remove("hidden");

  setTimeout(()=>{
    connectingPage.classList.add("hidden");
    openChat();
  },2000);
}

let chatMessages = JSON.parse(localStorage.getItem("chat")) || [];

function openChat(){
  requestBtn.style.display = "none";

  home.classList.add("hidden");
  detail.classList.add("hidden");
  cartPage.classList.add("hidden");
  purchasePage.classList.add("hidden");
  editPage.classList.add("hidden");
  addPage.classList.add("hidden");
  connectingPage.classList.add("hidden");

  topSection.style.display = "none";

  chatPage.classList.remove("hidden");

  chatActive = true;
  chatBubble.classList.add("hidden");

  if(chatMessages.length === 0){
    chatMessages.push({sender:"bot", text:"Halo! Ada yang bisa kami bantu?"});
    saveChat();
  }

  renderChat();
}
function sendMessage(){
  let text = chatInput.value.trim();
  if(!text) return;

  // save user message
  chatMessages.push({sender:"user", text});
  chatInput.value = "";

  renderChat();
  saveChat();

  // fake reply
  setTimeout(()=>{
    chatMessages.push({sender:"bot", text:"Baik kak, kami cek dulu ya 🙏"});
    renderChat();
    saveChat();
  },1000);
}

function saveChat(){
  localStorage.setItem("chat", JSON.stringify(chatMessages));
}

function renderChat(){
  chatBox.innerHTML = "";

  chatMessages.forEach(msg => {
    chatBox.innerHTML += `
      <div class="msg ${msg.sender}">
        ${msg.text}
      </div>
    `;
  });

  chatBox.scrollTop = chatBox.scrollHeight;
}

let chatActive = false;

/* =========================
BOTTOM NAV JS
PUT in <script>
========================= */

function clearPages(){
  home.classList.add("hidden");
  detail.classList.add("hidden");
  cartPage.classList.add("hidden");
  purchasePage.classList.add("hidden");
  editPage.classList.add("hidden");
  addPage.classList.add("hidden");
  connectingPage.classList.add("hidden");
  chatPage.classList.add("hidden");
  ordersPage.classList.add("hidden");
  notifPage.classList.add("hidden");
}

function setActive(el){
  document.querySelectorAll(".nav-item").forEach(item=>{
    item.classList.remove("active");
  });
  el.classList.add("active");
}

/* HOME */
function goHome(el){
  clearPages();
  home.classList.remove("hidden");
  topSection.style.display="block";
  requestBtn.style.display="block";
  renderProducts();
  setActive(el);
}

/* ORDERS */
function openOrders(el){
  clearPages();
  ordersPage.classList.remove("hidden");
  topSection.style.display="none";
  requestBtn.style.display="none";
  setActive(el);
}

/* CHAT */
function openChatNav(el){
  clearPages();
  topSection.style.display="none";
  requestBtn.style.display="none";
  chatPage.classList.remove("hidden");

  if(chatMessages.length === 0){
    chatMessages.push({
      sender:"bot",
      text:"Halo! Ada yang bisa kami bantu?"
    });
    saveChat();
  }

  renderChat();
  setActive(el);
}

/* NOTIF */
function openNotif(el){
  clearPages();
  notifPage.classList.remove("hidden");
  topSection.style.display="none";
  requestBtn.style.display="none";
  setActive(el);
}

/* INIT */
renderCategories();
renderProducts();
cartCount.innerText = cart.reduce((sum, item) => sum + item.qty, 0);

function saveData(){
  localStorage.setItem("products", JSON.stringify(products));
  localStorage.setItem("cart", JSON.stringify(cart));
}


cartCount.innerText = cart.reduce((sum, item) => sum + item.qty, 0);
