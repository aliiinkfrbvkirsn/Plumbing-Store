const $ = (s, root=document) => root.querySelector(s);
const SUPABASE_URL = "https://etyynfojwjpclulncane.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ZkDOwa4mtMunTO-_A4FvVQ_KAGA8jqA";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
const translations = {
  ru:{eyebrow:"НАДЁЖНЫЕ ДЕТАЛИ ДЛЯ ВАШЕГО ДОМА",heroTitle:"Всё для сантехники.<br><em>В одном месте.</em>",heroText:"Подберите нужные запчасти, добавьте их в корзину и покажите список продавцу.",shopNow:"Перейти в каталог",heroBottom:"ПРОСТО. БЫСТРО. УДОБНО.",catalogEyebrow:"НАШ АССОРТИМЕНТ",catalogTitle:"Популярные товары",searchPlaceholder:"Поиск по товарам...",allCategories:"Все категории",info1Title:"Удобный выбор",info1Text:"Найдите нужную деталь через поиск и каталог.",info2Title:"Корзина под рукой",info2Text:"Количество и общая сумма считаются автоматически.",info3Title:"Список покупок",info3Text:"Соберите нужные товары и покажите список продавцу.",footerText:"Магазин сантехнических запчастей",cartTitle:"Корзина",cartInstruction:"Покажите этот список продавцу. Он поможет подобрать нужные товары и количество.",sellerTitle:"Кабинет продавца",sellerWarning:"Это демонстрационный кабинет. Перед запуском нужно подключить защищённую авторизацию.",addProduct:"Добавить товар",productName:"Название",price:"Цена (сом)",stock:"Количество",category:"Категория",image:"Ссылка на фото",saveProduct:"Сохранить товар",manageProducts:"Управление товарами",orders:"Заказы",add:"Добавить",out:"Нет в наличии",inStock:"В наличии",emptyCart:"Корзина пока пуста",emptyOrders:"Заказов пока нет",delete:"Удалить",products:"товаров",items:"поз.",order:"Заказ",orderPlaced:"Заказ оформлен!",added:"Добавлено в корзину",deleted:"Товар удалён",saved:"Товар сохранён",noResults:"Ничего не найдено",customer:"Покупатель"},
  ky:{eyebrow:"ҮЙҮҢҮЗ ҮЧҮН ИШЕНИМДҮҮ ТЕТИКТЕР",heroTitle:"Сантехника үчүн баары.<br><em>Бир жерде.</em>",heroText:"Керектүү тетиктерди тандап, себетке кошуп, тизмени сатуучуга көрсөтүңүз.",shopNow:"Каталогго өтүү",heroBottom:"ЖӨНӨКӨЙ. ТЕЗ. ЫҢГАЙЛУУ.",catalogEyebrow:"БИЗДИН ТОВАРЛАР",catalogTitle:"Популярдуу товарлар",searchPlaceholder:"Товарларды издөө...",allCategories:"Бардык категориялар",info1Title:"Ыңгайлуу тандоо",info1Text:"Керектүү тетикти издөө жана каталог аркылуу табыңыз.",info2Title:"Себет дайыма жаныңызда",info2Text:"Саны жана жалпы суммасы автоматтык эсептелет.",info3Title:"Тандалган товарлар",info3Text:"Керектүү товарларды чогултуп, тизмени сатуучуга көрсөтүңүз.",footerText:"Сантехникалык тетиктер дүкөнү",cartTitle:"Себет",cartInstruction:"Бул тизмени сатуучуга көрсөтүңүз. Ал керектүү товарларды жана санын тактоого жардам берет.",sellerTitle:"Сатуучунун кабинети",sellerWarning:"Бул демо кабинет. Ишке киргизүүдөн мурун коопсуз авторизация кошулушу керек.",addProduct:"Товар кошуу",productName:"Аталышы",price:"Баасы (сом)",stock:"Саны",category:"Категория",image:"Сүрөт шилтемеси",saveProduct:"Товарды сактоо",manageProducts:"Товарларды башкаруу",orders:"Буйрутмалар",add:"Кошуу",out:"Калган жок",inStock:"Бар",emptyCart:"Себет азырынча бош",emptyOrders:"Азырынча буйрутма жок",delete:"Өчүрүү",products:"товар",items:"даана",order:"Буйрутма",orderPlaced:"Буйрутма кабыл алынды!",added:"Себетке кошулду",deleted:"Товар өчүрүлдү",saved:"Товар сакталды",noResults:"Эч нерсе табылган жок",customer:"Кардар"},
  en:{eyebrow:"RELIABLE PARTS FOR YOUR HOME",heroTitle:"Everything plumbing.<br><em>All in one place.</em>",heroText:"Find the parts you need, add them to your cart and show your list to the seller.",shopNow:"Browse catalog",heroBottom:"SIMPLE. FAST. CONVENIENT.",catalogEyebrow:"OUR SELECTION",catalogTitle:"Popular products",searchPlaceholder:"Search products...",allCategories:"All categories",info1Title:"Easy discovery",info1Text:"Find the right part through search and the catalog.",info2Title:"Your cart, ready",info2Text:"Quantities and totals are calculated automatically.",info3Title:"Your selection",info3Text:"Collect the items you need and show the list to the seller.",footerText:"Plumbing parts store",cartTitle:"Your cart",cartInstruction:"Show this list to the seller. It helps confirm the items and quantities you need.",sellerTitle:"Seller dashboard",sellerWarning:"This is a demo dashboard. Secure authentication must be connected before launch.",addProduct:"Add product",productName:"Product name",price:"Price (KGS)",stock:"Quantity",category:"Category",image:"Image URL",saveProduct:"Save product",manageProducts:"Manage products",orders:"Orders",add:"Add",out:"Out of stock",inStock:"In stock",emptyCart:"Your cart is empty",emptyOrders:"No orders yet",delete:"Delete",products:"products",items:"items",order:"Order",orderPlaced:"Order placed!",added:"Added to cart",deleted:"Product deleted",saved:"Product saved",noResults:"No products found",customer:"Customer"}
};
let currentUser=null,currentProfile=null,authMode="login",authPurpose="seller",editingProductId=null;
const hasSellerAccess = () => ["seller","owner"].includes(currentProfile?.role);
let products = [];
let cart = JSON.parse(localStorage.getItem("plumb_cart") || "{}");
let orders = []; let messageRows=[]; let monthStats={revenue:0,purchases:0,expenses:0,profit:0}; let expenseRows=[];
let lang = localStorage.getItem("plumb_lang") || "ru";
const money = n => `${Number(n).toLocaleString("ru-RU")} сом`;
const t = key => translations[lang][key] || translations.ru[key] || key;
const save = () => {localStorage.setItem("plumb_cart",JSON.stringify(cart));};
const localized = (p, field) => { const value=p[field]; if(value && typeof value==="object" && !Array.isArray(value)) return value[lang] || value.ru || value.ky || value.en || ""; return p[field+(lang==="ky"?"Ky":lang==="en"?"En":"")] || value || ""; };
async function loadProducts(){
 $("#product-grid").innerHTML='<div class="loading-state" role="status">Загружаем товары…</div>';
 try {
  const result=await db.from("products").select("id,sku,name,description,category,price,stock,image_path,is_active").eq("is_active",true).order("created_at",{ascending:false});
  if(result.error) throw result.error;
  products=(result.data||[]).map(p=>({id:p.id,sku:p.sku,name:p.name||{},description:p.description||{},category:p.category||"Other",price:Number(p.price)||0,stock:Number(p.stock)||0,image_path:p.image_path||null,sku:p.sku||"",image:p.image_path?(p.image_path.startsWith("http")?p.image_path:SUPABASE_URL+"/storage/v1/object/public/product-images/"+p.image_path.split("/").map(encodeURIComponent).join("/")):"",emoji:"🔧"}));
  if(products.length===0){$("#product-grid").innerHTML='<div class="empty-state"><strong>Пока нет товаров</strong><br>Продавец ещё не добавил товары. Они появятся здесь автоматически.</div>';$("#product-count").textContent="0 товаров";}else{renderProducts();}
  renderCart(); renderSeller();
 } catch(error) {
  console.error("Supabase products load failed:",error);
  $("#product-grid").innerHTML=`<div class="empty-state load-error"><strong>Не удалось загрузить товары</strong><br>${esc(error.message||"Проверь подключение к базе данных.")}<br><button type="button" id="retry-products" class="button button-light">Повторить</button></div>`;
  toast("Ошибка загрузки каталога");
 }
}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2200);}
function applyLanguage(){
 document.documentElement.lang=lang;$("#language").value=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;el.innerHTML=t(key)});
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
 renderProducts();renderCart();renderSeller();
}
function renderProducts(){
 const query=$("#search").value.trim().toLowerCase(),category=$("#category-filter").value;
 const filtered=products.filter(p=>(localized(p,"name").toLowerCase().includes(query)||localized(p,"category").toLowerCase().includes(query))&&(category==="all"||p.category===category));
 $("#product-count").textContent=`${products.length} ${t("products")}`;
 $("#category-filter").innerHTML=`<option value="all">${t("allCategories")}</option>`+[...new Set(products.map(p=>p.category))].map(c=>`<option value="${esc(c)}">${esc(products.find(p=>p.category===c)?.[lang==="ky"?"categoryKy":lang==="en"?"categoryEn":"category"]||c)}</option>`).join("");
 $("#category-filter").value=category;
 $("#product-grid").innerHTML=filtered.length?filtered.map(p=>`<article class="product-card"><div class="product-image">${p.image?`<img src="${esc(p.image)}" alt="${esc(localized(p,"name"))}" onerror="this.remove()">`:`<span class="product-placeholder">${p.emoji||"🔧"}</span>`}<span class="stock-pill">${p.stock>0?t("inStock"):t("out")}</span></div><div class="product-info"><span class="product-category">${esc(localized(p,"category"))}</span><h3>${esc(localized(p,"name"))}</h3><div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="add-button" data-add="${p.id}" aria-label="${t("add")}" ${p.stock<=0?"disabled":""}><span aria-hidden="true">+</span> ${t("add")}</button></div></div></article>`).join(""):`<div class="empty-state">${t("noResults")}</div>`;
}
function renderCart(){
 const entries=Object.entries(cart).filter(([id,q])=>q>0&&products.some(p=>String(p.id)===String(id)));
 const count=entries.reduce((s,[,q])=>s+q,0);
 $("#cart-count").textContent=count;
 const total=entries.reduce((sum,[id,q])=>{const p=products.find(x=>String(x.id)===String(id));return sum+(p?Number(p.price)*q:0);},0);
 $("#cart-total").innerHTML=entries.length?`<span>Итого</span><strong>${money(total)}</strong>`:"";
 $("#cart-items").innerHTML=entries.length?entries.map(([id,q])=>{const p=products.find(x=>String(x.id)===String(id));return `<div class="cart-row"><div class="cart-thumb">${p.image?`<img src="${esc(p.image)}" alt="">`:p.emoji||"🔧"}</div><div><h4>${esc(localized(p,"name"))}</h4><small>${money(p.price)}</small><div class="qty-controls"><button data-qty="${id}" data-delta="-1">−</button><b>${q}</b><button data-qty="${id}" data-delta="1">+</button></div></div><strong>${money(p.price*q)}</strong></div>`}).join(""):`<div class="empty-state">${t("emptyCart")}</div>`;
 $("#checkout-form").hidden=!currentUser;
 $("#checkout-auth-note").hidden=!!currentUser;
 save();
}
function renderSeller(){
 if(!currentProfile || !hasSellerAccess()){ $("#seller-stats").innerHTML=""; $("#seller-products").innerHTML="<div class=\"empty-state\">Войдите как продавец, чтобы управлять товарами.</div>"; $("#seller-orders").innerHTML=""; return; }
 $("#seller-title").textContent=currentProfile.role==="owner"?"Кабинет владельца":"Кабинет продавца";
 $("#seller-stats").innerHTML=`<div class="stat"><strong>${products.length}</strong><span>${t("products")}</span></div><div class="stat"><strong>${products.reduce((s,p)=>s+p.stock,0)}</strong><span>${t("items")}</span></div><div class="stat"><strong>${orders.length}</strong><span>${t("orders")}</span></div>`;
 $("#seller-products").innerHTML=products.map(p=>`<div class="seller-product"><span><b>${esc(localized(p,"name"))}</b><br><small>${money(p.price)} · ${p.stock} ${t("items")}</small></span><span><button data-edit="${p.id}">Изменить</button> <button data-delete="${p.id}">${t("delete")}</button></span></div>`).join("");
 $("#seller-orders").innerHTML=orders.length?orders.slice().reverse().map(o=>`<div class="seller-order"><span><b>${t("order")} #${String(o.id).slice(0,8)}</b><br><small>${esc(o.customer_name||o.name||"")} · ${esc(o.phone||"")} · ${esc(o.status||"pending")}</small></span><strong>${money(o.total)}</strong><select data-order-status="${o.id}"><option value="pending" ${o.status==="pending"?"selected":""}>Новый</option><option value="confirmed" ${o.status==="confirmed"?"selected":""}>Подтверждён</option><option value="processing" ${o.status==="processing"?"selected":""}>В обработке</option><option value="ready" ${o.status==="ready"?"selected":""}>Готов</option><option value="completed" ${o.status==="completed"?"selected":""}>Завершён</option><option value="cancelled" ${o.status==="cancelled"?"selected":""}>Отменён</option></select></div>`).join(""):`<div class="empty-state">${t("emptyOrders")}</div>`;
}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("#language").addEventListener("change",async e=>{lang=e.target.value;localStorage.setItem("plumb_lang",lang);applyLanguage();if(currentUser){const {error}=await db.from("profiles").update({language:lang}).eq("id",currentUser.id);if(error)console.warn("Could not save language preference",error);}});
$("#product-grid").addEventListener("click",e=>{if(e.target.closest("#retry-products"))loadProducts();});
$("#search").addEventListener("input",renderProducts);$("#category-filter").addEventListener("change",renderProducts);
$("#product-grid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=b.dataset.add,p=products.find(x=>String(x.id)===String(id));if((cart[id]||0)<p.stock){cart[id]=(cart[id]||0)+1;renderCart();syncCartToCloud();toast(t("added"));}});
$("#cart-open").addEventListener("click",()=>{$("#cart-overlay").hidden=false;renderCart();});
$("#customer-auth-open").addEventListener("click",()=>openAuth("customer"));
$("#customer-message-login").addEventListener("click",()=>openAuth("customer"));
$("#seller-open").addEventListener("click",async()=>{if(!currentUser||!hasSellerAccess()){openAuth();return;}$("#seller-overlay").hidden=false;renderSeller();await loadAnalytics();});
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>$("#"+b.dataset.close+"-overlay").hidden=true));
document.querySelectorAll(".overlay").forEach(o=>o.addEventListener("click",e=>{if(e.target===o)o.hidden=true}));
$("#checkout-form").addEventListener("submit",async e=>{
 e.preventDefault();
 if(!currentUser){openAuth("customer");return;}
 const items=Object.entries(cart).filter(([id,q])=>q>0&&products.some(p=>String(p.id)===String(id))).map(([product_id,quantity])=>({product_id,quantity}));
 if(!items.length){toast("Корзина пуста");return;}
 const fd=new FormData(e.currentTarget);
 const button=e.currentTarget.querySelector('button[type="submit"]');button.disabled=true;
 try{
  const {data,error}=await db.rpc("place_order",{p_items:items,p_customer_name:String(fd.get("customer_name")).trim(),p_phone:String(fd.get("phone")).trim(),p_note:String(fd.get("note")||"").trim()||null});
  if(error)throw error;
  cart={};save();e.currentTarget.reset();renderCart();await loadOrders();toast("Заказ оформлен · "+String(data).slice(0,8));
 }catch(err){toast("Не удалось оформить заказ: "+(err.message||"проверьте данные"));}
 finally{button.disabled=false;}
});
$("#customer-message-form").addEventListener("submit",async e=>{
 e.preventDefault();
 if(!currentUser){openAuth("customer");return;}
 const body=String(new FormData(e.currentTarget).get("body")||"").trim();if(!body)return;
 const button=e.currentTarget.querySelector('button[type="submit"]');button.disabled=true;
 const {error}=await db.from("messages").insert({sender_id:currentUser.id,body});
 button.disabled=false;
 if(error){toast("Не удалось отправить сообщение: "+error.message);return;}
 e.currentTarget.reset();await loadMessages();toast("Сообщение отправлено продавцу");
});
$("#cart-items").addEventListener("click",async e=>{const b=e.target.closest("[data-qty]");if(!b)return;const id=b.dataset.qty,delta=Number(b.dataset.delta),p=products.find(x=>String(x.id)===String(id));cart[id]=Math.max(0,Math.min(p.stock,(cart[id]||0)+delta));if(!cart[id])delete cart[id];renderCart();await syncCartToCloud();});
$("#product-form").addEventListener("submit",async e=>{e.preventDefault();if(!currentUser||!currentProfile||!hasSellerAccess()){toast("Нет доступа продавца");return;}const fd=new FormData(e.target),name=String(fd.get("name")).trim(),category=String(fd.get("category")||"").trim(),sku=String(fd.get("sku")||"").trim();let imagePath=null;const file=fd.get("imageFile");if(file&&file.size){const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,"_");const path=currentUser.id+"/"+crypto.randomUUID()+"-"+safeName;const upload=await db.storage.from("product-images").upload(path,file,{upsert:false,contentType:file.type});if(upload.error){toast("Ошибка загрузки фото: "+upload.error.message);return;}imagePath=path;}else if(String(fd.get("image")||"").trim()){imagePath=String(fd.get("image")).trim();}else if(editingProductId){imagePath=products.find(p=>String(p.id)===String(editingProductId))?.image_path||null;}const existing=products.find(p=>String(p.id)===String(editingProductId));const unitCost=Number(fd.get("unit_cost"))||0;const payload={name:{ru:name},description:{ru:""},category:category||null,sku:sku||null,price:Number(fd.get("price")),stock:Number(fd.get("stock")),image_path:imagePath,is_active:true};let result;if(editingProductId){result=await db.from("products").update(payload).eq("id",editingProductId).select().single();}else{payload.created_by=currentUser.id;result=await db.from("products").insert(payload).select().single();}if(result.error){console.error(result.error);toast("Не удалось сохранить товар: "+result.error.message);return;}if(!editingProductId&&Number(fd.get("stock"))>0){const m=await db.from("stock_movements").insert({product_id:result.data.id,movement_type:"purchase",quantity_change:Number(fd.get("stock")),unit_cost:unitCost,note:"Начальный остаток",created_by:currentUser.id});if(m.error)console.warn("Stock movement:",m.error);}if(editingProductId&&existing&&Number(fd.get("stock"))!==existing.stock){const delta=Number(fd.get("stock"))-existing.stock;if(delta!==0){const m=await db.from("stock_movements").insert({product_id:editingProductId,movement_type:delta>0?"purchase":"adjustment",quantity_change:delta,unit_cost:delta>0?unitCost:null,note:"Корректировка остатка",created_by:currentUser.id});if(m.error)console.warn(m.error);}}editingProductId=null;e.target.reset();$("#product-form button[type=submit]").textContent=t("saveProduct");await loadProducts();toast(t("saved"));});
$("#seller-products").addEventListener("click",async e=>{const del=e.target.closest("[data-delete]");const edit=e.target.closest("[data-edit]");if(edit){const p=products.find(x=>String(x.id)===String(edit.dataset.edit));if(!p)return;editingProductId=p.id;const f=$("#product-form");f.elements.name.value=localized(p,"name");f.elements.price.value=p.price;f.elements.stock.value=p.stock;f.elements.category.value=p.category||"";f.elements.sku.value=p.sku||"";f.elements.image.value="";$("#product-form button[type=submit]").textContent="Сохранить изменения";return;}if(del){if(!confirm("Удалить этот товар?"))return;const id=del.dataset.delete;const {error}=await db.from("products").delete().eq("id",id);if(error){toast("Не удалось удалить: "+error.message);return;}delete cart[id];save();await loadProducts();toast(t("deleted"));}});
function setAuthMode(mode){
 authMode=mode;
 const registering=mode==="register";
 $("#auth-status").textContent="";
 $("#auth-title").textContent=registering?(authPurpose==="seller"?"Регистрация продавца":"Регистрация покупателя"):(authPurpose==="seller"?"Вход продавца":"Вход покупателя");
 $("#auth-submit").textContent=registering?"Создать аккаунт":"Войти в кабинет";
 $("#auth-name-row").hidden=!registering;
 $("#auth-form").elements.full_name.required=registering;
 $("#auth-form").elements.password.autocomplete=registering?"new-password":"current-password";
 $("#auth-form").elements.password.minLength=registering?8:1;
 $("#auth-form").elements.password.placeholder=registering?"Не менее 8 символов":"Введите пароль";
 $("#auth-switch").textContent=registering?"Уже есть аккаунт? Войти":"Нет аккаунта? Зарегистрироваться";
 $("#auth-help").textContent=authPurpose==="seller"?(registering?"Создайте аккаунт продавца. После подтверждения email владелец магазина должен выдать права продавца.":"Войдите в аккаунт с правами продавца или владельца."):(registering?"Создайте аккаунт покупателя. После подтверждения email можно будет оформлять заказы.":"Войдите, чтобы оформлять заказы и писать продавцу.");
}
function openAuth(purpose="seller"){
 authPurpose=purpose;
 $("#auth-status").textContent="";
 $("#auth-signout").hidden=!currentUser;
 setAuthMode("login");
 $("#auth-overlay").hidden=false;
}
async function refreshSession(){const {data:{session}}=await db.auth.getSession();currentUser=session?.user||null;currentProfile=null;if(currentUser){const {data,error}=await db.from("profiles").select("id,full_name,phone,language,role").eq("id",currentUser.id).maybeSingle();if(!error)currentProfile=data;if(currentProfile?.language){lang=currentProfile.language;localStorage.setItem("plumb_lang",lang);$("#language").value=lang;applyLanguage();}await loadCloudCart();}renderAccount();renderSeller();if(currentUser){await loadOrders();await loadMessages();if(hasSellerAccess())await loadAnalytics();}}
function renderAccount(){$("#auth-signout").hidden=!currentUser;$("#customer-message-form").hidden=!currentUser;$("#customer-message-auth").hidden=!!currentUser;renderCart();renderMyOrders();}
function renderMyOrders(){const el=$("#my-orders");if(!el)return;if(!currentUser){el.innerHTML='<div class="empty-state">Войдите, чтобы увидеть историю заказов.</div>';return;}el.innerHTML=orders.length?orders.map(o=>'<div class="seller-order"><span><b>Заказ #'+String(o.id).slice(0,8)+'</b><br><small>'+new Date(o.created_at).toLocaleDateString()+' · '+esc(o.status||"pending")+'</small></span><strong>'+money(o.total)+'</strong></div>').join(""):'<div class="empty-state">Заказов пока нет.</div>';}
async function loadOrders(){if(!currentUser)return;const {data,error}=await db.from("orders").select("id,customer_name,phone,total,status,created_at").order("created_at",{ascending:false});if(error){console.warn(error);return;}orders=data||[];renderSeller();renderMyOrders();}
async function loadMessages(){if(!currentUser)return;const {data,error}=await db.from("messages").select("id,sender_id,recipient_id,body,created_at").order("created_at",{ascending:false}).limit(50);if(error){console.warn(error);return;}messageRows=data||[];renderMessages();}
function renderMessages(){const mine=$("#my-messages"),seller=$("#seller-messages");if(mine)mine.innerHTML=messageRows.filter(m=>m.sender_id===currentUser?.id||m.recipient_id===currentUser?.id).map(m=>'<div class="message-card"><b>'+((m.sender_id===currentUser?.id)?"Вы":"Ответ продавца")+'</b><small>'+new Date(m.created_at).toLocaleString()+'</small><div>'+esc(m.body)+'</div></div>').join("")||"";if(seller&&hasSellerAccess())seller.innerHTML=messageRows.map(m=>'<div class="message-card"><b>Сообщение · '+String(m.sender_id).slice(0,8)+'</b><small>'+new Date(m.created_at).toLocaleString()+'</small><div>'+esc(m.body)+'</div><form data-reply="'+m.sender_id+'"><input name="body" required maxlength="4000" placeholder="Ответить покупателю"><button type="submit">Ответить</button></form></div>').join("")||'<div class="empty-state">Сообщений пока нет.</div>';}
async function loadAnalytics(){if(!currentUser||!hasSellerAccess())return;const start=new Date();start.setDate(1);start.setHours(0,0,0,0);const iso=start.toISOString();const [o,e,m]=await Promise.all([db.from("orders").select("total,status,created_at").gte("created_at",iso),db.from("expenses").select("amount,category,note,occurred_at").gte("occurred_at",iso).order("occurred_at",{ascending:false}),db.from("stock_movements").select("quantity_change,unit_cost,movement_type,created_at").gte("created_at",iso)]);if(o.error||e.error||m.error){console.warn(o.error||e.error||m.error);return;}orders=orders||[];expenseRows=e.data||[];const revenue=(o.data||[]).filter(x=>x.status==="completed").reduce((s,x)=>s+Number(x.total),0);const purchases=(m.data||[]).filter(x=>x.movement_type==="purchase"&&Number(x.quantity_change)>0).reduce((s,x)=>s+Number(x.unit_cost||0)*Number(x.quantity_change),0);const expenses=expenseRows.reduce((s,x)=>s+Number(x.amount),0);monthStats={revenue,purchases,expenses,profit:revenue-purchases-expenses};$("#seller-analytics").innerHTML=[["Продажи",revenue],["Закупки",purchases],["Расходы",expenses],["Прибыль",monthStats.profit]].map(([k,v])=>'<div class="stat"><strong>'+money(v)+'</strong><span>'+k+'</span></div>').join("");$("#seller-expenses").innerHTML=expenseRows.length?expenseRows.map(x=>'<div class="seller-product"><span><b>'+esc(x.category)+'</b><br><small>'+esc(x.note||"")+'</small></span><strong>'+money(x.amount)+'</strong></div>').join(""):"<div class=\"empty-state\">Расходов за этот месяц пока нет.</div>";}

async function loadCloudCart(){if(!currentUser)return;const localCart={...cart};const {data,error}=await db.from("cart_items").select("product_id,quantity").eq("user_id",currentUser.id);if(error)return;cart={...localCart};(data||[]).forEach(x=>cart[x.product_id]=Math.max(Number(cart[x.product_id]||0),Number(x.quantity||0)));renderCart();await syncCartToCloud();}
async function syncCartToCloud(){if(!currentUser)return;const del=await db.from("cart_items").delete().eq("user_id",currentUser.id);if(del.error){console.warn(del.error);return;}const rows=Object.entries(cart).filter(([,q])=>q>0).map(([product_id,quantity])=>({user_id:currentUser.id,product_id,quantity}));if(rows.length){const ins=await db.from("cart_items").insert(rows);if(ins.error)console.warn(ins.error);}}
$("#auth-switch").addEventListener("click",()=>setAuthMode(authMode==="login"?"register":"login"));
$("#auth-resend-confirmation").addEventListener("click",async()=>{const email=String($("#auth-form").elements.email.value||"").trim().toLowerCase();if(!email){$("#auth-status").textContent="Сначала укажи email.";return;}const {error}=await db.auth.resend({type:"signup",email});$("#auth-status").textContent=error?"Не удалось отправить письмо: "+error.message:"Письмо для подтверждения отправлено. Проверь входящие и папку Спам.";});
$("#auth-form").addEventListener("submit",async e=>{
 e.preventDefault();
 const fd=new FormData(e.currentTarget),email=String(fd.get("email")||"").trim().toLowerCase(),password=String(fd.get("password")||""),fullName=String(fd.get("full_name")||"").trim();
 const btn=$("#auth-submit"),status=$("#auth-status"),registering=authMode==="register";
 $("#auth-resend-confirmation").hidden=true;
 btn.disabled=true;$("#auth-switch").disabled=true;status.textContent=registering?"Создаём аккаунт…":"Проверяем данные…";
 try{
  if(!window.supabase)throw new Error("Не загрузилась библиотека авторизации. Обновите страницу.");
  if(registering){
   if(password.length<8)throw new Error("Пароль должен содержать не менее 8 символов.");
   if(!fullName)throw new Error("Укажите имя.");
   const {data,error}=await db.auth.signUp({email,password,options:{data:{full_name:fullName}}});
   if(error)throw error;
   if(data.session){
    await refreshSession();
    if(authPurpose==="seller"){
     if(hasSellerAccess()){
      $("#auth-overlay").hidden=true;$("#seller-overlay").hidden=false;renderSeller();await loadAnalytics();toast("Аккаунт продавца создан");
     }else{
      status.textContent="Аккаунт создан. Владелец магазина должен выдать права продавца.";
     }
    }else{
     $("#auth-overlay").hidden=true;renderAccount();toast("Аккаунт покупателя создан");
    }
   }else{
    status.textContent=authPurpose==="seller"?"Аккаунт создан. Подтвердите email, затем владелец должен выдать права продавца.":"Аккаунт создан. Проверьте почту и подтвердите email, затем войдите.";
   }
  }else{
   const {error}=await db.auth.signInWithPassword({email,password});
   if(error)throw error;
   await refreshSession();
   if(authPurpose==="seller"&&!hasSellerAccess()){
    await db.auth.signOut();currentUser=null;currentProfile=null;renderSeller();renderAccount();
    throw new Error("У этого аккаунта пока нет прав продавца или владельца.");
   }
   $("#auth-overlay").hidden=true;
   if(authPurpose==="seller"){
    $("#seller-overlay").hidden=false;renderSeller();await loadAnalytics();toast("Добро пожаловать в кабинет");
   }else{
    renderAccount();toast("Вы вошли в аккаунт");
   }
  }
 }catch(err){
  console.error("Seller authentication failed:",err);
  status.textContent=(registering?"Не удалось зарегистрироваться: ":"Не удалось войти: ")+(err.message||"Проверьте данные");
  if(!registering && /email not confirmed/i.test(err.message||"")) $("#auth-resend-confirmation").hidden=false;
 }finally{
  btn.disabled=false;$("#auth-switch").disabled=false;
  btn.textContent=authMode==="register"?"Создать аккаунт":"Войти в кабинет";
 }
});
$("#seller-messages").addEventListener("submit",async e=>{const form=e.target.closest("form[data-reply]");if(!form)return;e.preventDefault();const body=String(new FormData(form).get("body")).trim();const {error}=await db.from("messages").insert({sender_id:currentUser.id,recipient_id:form.dataset.reply,body});if(error){toast("Не удалось отправить ответ: "+error.message);return;}await loadMessages();toast("Ответ отправлен");});
$("#expense-form").addEventListener("submit",async e=>{e.preventDefault();if(!hasSellerAccess())return;const fd=new FormData(e.target);const {error}=await db.from("expenses").insert({category:String(fd.get("category")).trim(),amount:Number(fd.get("amount")),note:String(fd.get("note")||"").trim()||null,created_by:currentUser.id});if(error){toast("Ошибка расхода: "+error.message);return;}e.target.reset();await loadAnalytics();toast("Расход сохранён");});
$("#seller-orders").addEventListener("change",async e=>{const s=e.target.closest("[data-order-status]");if(!s)return;const {error}=await db.from("orders").update({status:s.value}).eq("id",s.dataset.orderStatus);if(error){toast("Не удалось изменить статус: "+error.message);await loadOrders();return;}await loadOrders();toast("Статус заказа обновлён");});
$("#export-report").addEventListener("click",()=>{const rows=[["Показатель","Сумма (KGS)"],["Продажи",monthStats.revenue],["Закупки",monthStats.purchases],["Расходы",monthStats.expenses],["Прибыль",monthStats.profit],[],["Расходы","Сумма","Комментарий"],...expenseRows.map(x=>[x.category,x.amount,x.note||""])];const csv="\uFEFF"+rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(";")).join("\n");const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8;"}));const a=document.createElement("a");a.href=url;a.download="plumbing-store-report.csv";a.click();URL.revokeObjectURL(url);});
$("#print-report").addEventListener("click",()=>{const w=window.open("","_blank");if(!w){toast("Разреши всплывающее окно для PDF");return;}w.document.write("<html><head><title>Отчёт магазина</title><style>body{font:16px Arial;padding:30px}h1{font-size:22px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:8px;text-align:left}</style></head><body><h1>Месячный отчёт — СантехМаркет</h1><p>Сформирован: "+new Date().toLocaleDateString()+"</p><table><tr><th>Показатель</th><th>Сумма, сом</th></tr>"+[["Продажи",monthStats.revenue],["Закупки",monthStats.purchases],["Расходы",monthStats.expenses],["Прибыль",monthStats.profit]].map(x=>"<tr><td>"+x[0]+"</td><td>"+x[1]+"</td></tr>").join("")+"</table></body></html>");w.document.close();w.print();});
$("#auth-signout").addEventListener("click",async()=>{const {error}=await db.auth.signOut();if(error){toast(error.message);return;}currentUser=null;currentProfile=null;cart={};orders=[];save();renderAccount();renderCart();renderSeller();$("#auth-overlay").hidden=true;toast("Вы вышли из аккаунта");});
db.auth.onAuthStateChange(()=>{setTimeout(()=>refreshSession(),0);});
$("#qr-open").addEventListener("click",()=>{$("#qr-overlay").hidden=false;$("#qr-code").innerHTML="";if(!window.QRCode){toast("Не удалось загрузить генератор QR-кода. Проверь интернет.");return;}new QRCode($("#qr-code"),{text:location.href.split("#")[0],width:220,height:220,correctLevel:QRCode.CorrectLevel.M});});
$("#qr-download").addEventListener("click",()=>{const c=$("#qr-code canvas"),img=$("#qr-code img");const src=c?c.toDataURL("image/png"):img?.src;if(!src){toast("Сначала создай QR-код");return;}const a=document.createElement("a");a.href=src;a.download="plumbing-store-qr.png";a.click();});
let installPrompt=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("#install-app").hidden=false;});$("#install-app").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("#install-app").hidden=true;});
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(err=>console.warn("PWA worker:",err)));}
$("#year").textContent=new Date().getFullYear();applyLanguage();loadProducts();refreshSession();