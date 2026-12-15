(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const money = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n||0);
  const date = s => s ? new Date(s+"T00:00:00").toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"}) : "-";
  let data=KacoStore.get(), toastTimer;
  const today=new Date().toISOString().slice(0,10);
  $("#today-date").textContent=new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  $("#movement-date").value=today; $("#b-date").value=today;
  const showToast=msg=>{const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2600);};
  const persist=()=>{const ok=KacoStore.setProducts(data.products)&&KacoStore.setMovements(data.movements)&&KacoStore.setBlogs(data.blogs);if(!ok)showToast("Penyimpanan gagal. Periksa ruang browser.");};
  function login(){ $("#login-screen").hidden=true;$("#admin-app").hidden=false;renderAll(); }
  if(sessionStorage.getItem("kaco_demo_auth")==="yes") login();
  $("#login-form").addEventListener("submit",e=>{e.preventDefault();if($("#username").value==="admin"&&$("#password").value==="kaco123"){sessionStorage.setItem("kaco_demo_auth","yes");$("#login-error").textContent="";login();}else $("#login-error").textContent="Username atau password tidak sesuai.";});
  $("#logout-btn").addEventListener("click",()=>{sessionStorage.removeItem("kaco_demo_auth");$("#admin-app").hidden=true;$("#login-screen").hidden=false;});
  const tabs=["overview","products","movements","blog"];
  function go(tab){tabs.forEach(t=>{$("#tab-"+t).classList.toggle("active",t===tab);$(`[data-tab="${t}"]`).classList.toggle("active",t===tab);});$("#page-title").textContent={overview:"Ringkasan",products:"Data Produk",movements:"Barang Masuk / Keluar",blog:"Informasi Website"}[tab];}
  $$("[data-tab]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.tab)));
  $$("[data-goto]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.goto)));
  function status(p){return p.stock<=0?'<span class="status status-out">Habis</span>':p.stock<=p.min?'<span class="status status-low">Menipis</span>':'<span class="status status-ok">Tersedia</span>';}
  function renderOverview(){
    $("#stat-products").textContent=data.products.length;$("#stat-stock").textContent=data.products.reduce((a,p)=>a+p.stock,0).toLocaleString("id-ID");$("#stat-low").textContent=data.products.filter(p=>p.stock<=p.min).length;$("#stat-movements").textContent=data.movements.length;
    $("#overview-table").innerHTML=data.products.slice(0,7).map(p=>`<tr><td><b>${esc(p.name)}</b></td><td>${esc(p.category)}</td><td>${p.stock}</td><td>${money(p.price)}</td><td>${status(p)}</td></tr>`).join("")||'<tr><td colspan="5" class="table-empty">Belum ada produk.</td></tr>';
    $("#recent-movements").innerHTML=data.movements.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5).map(m=>{const p=data.products.find(x=>x.id===m.productId);return `<div class="activity-item"><span class="movement-icon ${m.type}">${m.type==="in"?"↓":"↑"}</span><div><b>${esc(p?.name||"Produk dihapus")}</b><small>${m.type==="in"?"Barang masuk":"Barang keluar"} · ${date(m.date)}</small></div><strong class="${m.type}">${m.type==="in"?"+":"−"}${m.qty}</strong></div>`;}).join("")||'<p class="muted">Belum ada transaksi.</p>';
  }
  function renderProducts(){
    $("#products-table").innerHTML=data.products.map(p=>`<tr><td><b>${esc(p.name)}</b></td><td>${esc(p.category)}</td><td>${p.stock}</td><td>${p.min}</td><td>${money(p.price)}</td><td><div class="table-actions"><button data-edit-product="${p.id}">Edit</button><button class="danger-link" data-delete-product="${p.id}">Hapus</button></div></td></tr>`).join("");
    $("#products-table-empty").hidden=data.products.length>0;
    $$("[data-edit-product]").forEach(b=>b.addEventListener("click",()=>editProduct(b.dataset.editProduct)));
    $$("[data-delete-product]").forEach(b=>b.addEventListener("click",()=>deleteProduct(b.dataset.deleteProduct)));
  }
  function renderMovements(){
    const sel=$("#movement-product");sel.innerHTML=data.products.map(p=>`<option value="${p.id}">${esc(p.name)} (stok: ${p.stock})</option>`).join("");
    $("#movement-form button[type=submit]").disabled=data.products.length===0;
    $("#movement-history").innerHTML=data.movements.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(m=>{const p=data.products.find(x=>x.id===m.productId);return `<div class="history-item"><div><b>${esc(p?.name||"Produk dihapus")}</b><small>${date(m.date)} · ${esc(m.note||"Tanpa catatan")}</small></div><span class="history-qty ${m.type}">${m.type==="in"?"+":"−"}${m.qty}</span></div>`;}).join("")||'<p class="muted">Belum ada pergerakan stok.</p>';
  }
  function renderBlogs(){
    $("#blog-admin-list").innerHTML=data.blogs.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(b=>`<article class="manage-item"><div><span class="section-kicker">${date(b.date)}</span><h3>${esc(b.title)}</h3><p>${esc(b.content)}</p></div><div class="table-actions"><button data-edit-blog="${b.id}">Edit</button><button class="danger-link" data-delete-blog="${b.id}">Hapus</button></div></article>`).join("")||'<div class="empty-state">Belum ada informasi.</div>';
    $$("[data-edit-blog]").forEach(b=>b.addEventListener("click",()=>editBlog(b.dataset.editBlog)));
    $$("[data-delete-blog]").forEach(b=>b.addEventListener("click",()=>deleteBlog(b.dataset.deleteBlog)));
  }
  function renderAll(){renderOverview();renderProducts();renderMovements();renderBlogs();}
  function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function openModal(id){$(id).hidden=false;} function closeModal(id){$(id).hidden=true;}
  $$("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal("#"+b.dataset.close+"-modal")));
  $("#add-product-btn").addEventListener("click",()=>{ $("#product-form").reset();$("#edit-product-id").value="";$("#product-modal-title").textContent="Tambah produk";$("#p-min").value=5;openModal("#product-modal");});
  function editProduct(id){const p=data.products.find(x=>x.id===id);if(!p)return;$("#product-form").reset();$("#edit-product-id").value=id;$("#product-modal-title").textContent="Edit produk";$("#p-name").value=p.name;$("#p-category").value=p.category;$("#p-stock").value=p.stock;$("#p-min").value=p.min;$("#p-price").value=p.price;$("#p-description").value=p.description||"";openModal("#product-modal");}
  $("#product-form").addEventListener("submit",e=>{e.preventDefault();const id=$("#edit-product-id").value;const p={id:id||"p"+Date.now(),name:$("#p-name").value.trim(),category:$("#p-category").value.trim(),stock:+$("#p-stock").value,min:+$("#p-min").value,price:+$("#p-price").value,description:$("#p-description").value.trim()};if(id)data.products=data.products.map(x=>x.id===id?p:x);else data.products.push(p);persist();renderAll();closeModal("#product-modal");showToast("Data produk berhasil disimpan.");});
  function deleteProduct(id){const p=data.products.find(x=>x.id===id);if(!p||!confirm(`Hapus produk "${p.name}"? Riwayat transaksi tetap tersimpan.`))return;data.products=data.products.filter(x=>x.id!==id);persist();renderAll();showToast("Produk dihapus.");}
  $("#movement-form").addEventListener("submit",e=>{e.preventDefault();const p=data.products.find(x=>x.id===$("#movement-product").value),type=$("#movement-type").value,qty=+$("#movement-qty").value;if(!p||qty<1)return;if(type==="out"&&qty>p.stock){$("#movement-message").textContent=`Stok tidak cukup. Stok saat ini ${p.stock} unit.`;$("#movement-message").className="form-message error";return;}p.stock+=type==="in"?qty:-qty;data.movements.unshift({id:"m"+Date.now(),productId:p.id,type,qty,date:$("#movement-date").value,note:$("#movement-note").value.trim()});persist();renderAll();e.target.reset();$("#movement-date").value=today;$("#movement-message").textContent="Transaksi berhasil disimpan.";$("#movement-message").className="form-message success";showToast("Pergerakan stok berhasil dicatat.");});
  $("#add-blog-btn").addEventListener("click",()=>{$("#blog-form").reset();$("#edit-blog-id").value="";$("#b-date").value=today;$("#blog-modal-title").textContent="Tulis informasi";openModal("#blog-modal");});
  function editBlog(id){const b=data.blogs.find(x=>x.id===id);if(!b)return;$("#edit-blog-id").value=id;$("#b-title").value=b.title;$("#b-date").value=b.date;$("#b-content").value=b.content;$("#blog-modal-title").textContent="Edit informasi";openModal("#blog-modal");}
  $("#blog-form").addEventListener("submit",e=>{e.preventDefault();const id=$("#edit-blog-id").value,b={id:id||"b"+Date.now(),title:$("#b-title").value.trim(),date:$("#b-date").value,content:$("#b-content").value.trim()};if(id)data.blogs=data.blogs.map(x=>x.id===id?b:x);else data.blogs.push(b);persist();renderBlogs();closeModal("#blog-modal");showToast("Informasi berhasil disimpan.");});
  function deleteBlog(id){if(!confirm("Hapus informasi ini?"))return;data.blogs=data.blogs.filter(x=>x.id!==id);persist();renderBlogs();showToast("Informasi dihapus.");}
})();