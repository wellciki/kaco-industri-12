(() => {
  const $ = s => document.querySelector(s);
  const money = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n || 0);
  const date = s => new Date(s+"T00:00:00").toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"});
  const products = KacoStore.get().products;
  const grid = $("#product-grid"), category = $("#category-filter"), search = $("#product-search");
  const cats = [...new Set(products.map(p=>p.category))].sort();
  cats.forEach(c => { const o=document.createElement("option"); o.value=c; o.textContent=c; category.append(o); });
  function renderProducts() {
    const q=search.value.toLowerCase(), c=category.value;
    const filtered=products.filter(p=>(p.name+" "+p.category+" "+p.description).toLowerCase().includes(q)&&(!c||p.category===c));
    grid.innerHTML="";
    filtered.forEach((p,i)=>{
      const el=document.createElement("article"); el.className="product-card";
      const status=p.stock<=0?"Habis":p.stock<=p.min?"Stok menipis":"Tersedia";
      el.innerHTML=`<div class="product-art art-${i%4}"><span>${String(p.category).toUpperCase()}</span><b>${String(p.name).split(" ").slice(0,2).join("<br>")}</b><i>KACO / SUPPLY</i></div><div class="product-info"><div class="product-title-row"><h3></h3><span class="stock-pill ${p.stock<=0?"out":p.stock<=p.min?"low":""}">${status}</span></div><p></p><div class="product-bottom"><strong>${money(p.price)}</strong><span>${p.stock} unit</span></div></div>`;
      el.querySelector("h3").textContent=p.name; el.querySelector(".product-info p").textContent=p.description||p.category; grid.append(el);
    });
    $("#product-result-count").textContent=`${filtered.length} produk`;
    $("#product-empty").hidden=filtered.length>0;
  }
  search.addEventListener("input",renderProducts); category.addEventListener("change",renderProducts); renderProducts();
  $("#hero-product-count").textContent=products.length;
  $("#hero-stock-count").textContent=products.reduce((a,p)=>a+p.stock,0).toLocaleString("id-ID");
  const blogs=KacoStore.get().blogs.sort((a,b)=>b.date.localeCompare(a.date));
  const blogList=$("#blog-list");
  blogs.forEach((b,i)=>{const el=document.createElement("article");el.className="blog-card";el.innerHTML=`<div class="blog-number">0${i+1}<span> / KACO UPDATE</span></div><h3></h3><p></p><time>${date(b.date)}</time>`;el.querySelector("h3").textContent=b.title;el.querySelector("p").textContent=b.content;blogList.append(el);});
  $("#blog-empty").hidden=blogs.length>0;
  $("#year").textContent=new Date().getFullYear();
  const toggle=$(".menu-toggle"), nav=$(".main-nav");
  toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
})();