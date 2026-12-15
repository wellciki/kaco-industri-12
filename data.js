/* Data demo disimpan di localStorage browser. */
(() => {
  const KEY = "kaco_industri_v1";
  const sample = {
    products: [
      {id:"p1",name:"Tinta Rubber Putih",category:"Tinta",stock:24,min:5,price:65000,description:"Tinta rubber putih untuk kebutuhan sablon tekstil."},
      {id:"p2",name:"Tinta Plastisol Hitam",category:"Tinta",stock:12,min:5,price:85000,description:"Tinta plastisol hitam untuk hasil cetak yang pekat."},
      {id:"p3",name:"Screen  T120",category:"Perlengkapan",stock:8,min:3,price:95000,description:"Screen sablon untuk kebutuhan produksi."},
      {id:"p4",name:"Rakel 20 cm",category:"Perlengkapan",stock:3,min:5,price:45000,description:"Rakel untuk membantu proses penarikan tinta."},
      {id:"p5",name:"Emulsi Afdruk",category:"Bahan kimia",stock:16,min:4,price:72000,description:"Bahan afdruk untuk proses pembuatan screen."},
      {id:"p6",name:"Plastisol Clear",category:"Tinta",stock:0,min:4,price:90000,description:"Tinta transparan untuk kebutuhan sablon."}
    ],
    movements: [
      {id:"m1",productId:"p1",type:"in",qty:20,date:"2026-12-10",note:"Stok awal"},
      {id:"m2",productId:"p2",type:"in",qty:12,date:"2026-12-10",note:"Stok awal"},
      {id:"m3",productId:"p4",type:"out",qty:2,date:"2026-12-12",note:"Pemakaian produksi"}
    ],
    blogs: [
      {id:"b1",title:"Informasi persediaan KACO INDUSTRI",date:"2026-12-15",content:"Website KACO INDUSTRI menyediakan informasi persediaan bahan dan perlengkapan sablon. Pengunjung dapat melihat produk dan jumlah stok yang tersedia."},
      {id:"b2",title:"Pentingnya pencatatan barang masuk dan keluar",date:"2026-12-12",content:"Pencatatan setiap pergerakan barang membantu pengelola memantau stok dan mengurangi selisih persediaan."}
    ]
  };
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) { localStorage.setItem(KEY, JSON.stringify(sample)); return structuredClone(sample); }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.products) || !Array.isArray(parsed.movements) || !Array.isArray(parsed.blogs)) throw new Error("Data tidak valid");
      return parsed;
    } catch (e) {
      console.error("Gagal membaca data KACO:", e);
      return structuredClone(sample);
    }
  }
  let state = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch (e) { console.error(e); return false; } }
  window.KacoStore = {
    get: () => structuredClone(state),
    setProducts: v => { state.products = v; return save(); },
    setMovements: v => { state.movements = v; return save(); },
    setBlogs: v => { state.blogs = v; return save(); },
    reset: () => { state = structuredClone(sample); save(); }
  };
})();