<template>
  <div class="admin-wrapper">
    <div class="shape circle-accent"></div>

    <div class="container py-5">
      <div class="admin-header fade-in">
        <h1 class="display-text">Boutique <span class="italic">Management</span></h1>
        <p class="subtitle">Curate your collection and monitor acquisitions.</p>
        <div class="minimal-divider"></div>
      </div>

      <div class="row g-4 mb-5 content-reveal">
        <div class="col-md-4">
          <div class="stat-card glass-panel">
            <span class="stat-label">Total Styles</span>
            <span class="stat-value">{{ products.length }}</span>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-card glass-panel">
            <span class="stat-label">Active Orders</span>
            <span class="stat-value">{{ orders.length }}</span>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-card glass-panel dark">
            <span class="stat-label text-beige">Boutique Status</span>
            <span class="stat-value text-beige">Operational</span>
          </div>
        </div>
      </div>

      <section class="management-section mb-5">
        <div class="glass-panel form-container">
          <h5 class="form-title">
            {{ editingId !== null ? "Modify Selection" : "Register New Style" }}
          </h5>
          <div class="minimal-divider-sm"></div>

          <div class="row g-3">
            <div class="col-md-6">
              <label class="input-label">Product Nomenclature</label>
              <input v-model="form.name" class="custom-input" placeholder="e.g. Nero Leather Boot" />
            </div>
            <div class="col-md-3">
              <label class="input-label">Investment Price</label>
              <input v-model.number="form.price" type="number" class="custom-input" placeholder="₹" />
            </div>
            <div class="col-md-3">
              <label class="input-label">Category</label>
              <select v-model="form.category" class="custom-select">
                <option disabled value="">Select</option>
                <option value="men">Men</option>
                <option value="women">Women</option>
              </select>
            </div>
            <div class="col-12 mt-4">
              <label class="input-label">Imagery Asset</label>
              <input type="file" class="custom-file-input" @change="onFileChange" />
            </div>
          </div>

          <div class="d-flex gap-3 mt-5">
            <button class="btn-primary" @click="submit">
              {{ editingId !== null ? "Update Registry" : "Archive Product" }}
            </button>
            <button v-if="editingId !== null" class="btn-secondary" @click="cancelEdit">
              Cancel
            </button>
          </div>
        </div>
      </section>

      <section class="product-list-section mt-10">
        <h3 class="section-subtitle">Inventory Ledger</h3>
        <div class="list-container">
          <div v-for="p in products" :key="p.id" class="item-row glass-panel">
            <div class="d-flex gap-4 align-items-center">
              <div class="img-wrapper">
                <img :src="`http://localhost:3000/uploads/${p.image}`" class="product-img" />
              </div>
              <div>
                <strong class="item-name">{{ p.name }}</strong>
                <div class="item-meta">₹ {{ p.price.toLocaleString() }} | {{ p.category.toUpperCase() }}</div>
              </div>
            </div>

            <div class="d-flex gap-3">
              <button class="action-btn edit" @click="edit(p)">Edit</button>
              <button class="action-btn delete" @click="remove(p.id)">Delete</button>
            </div>
          </div>
        </div>
      </section>

      <section class="orders-section mt-5">
        <h3 class="section-subtitle">Transaction Archive</h3>
        <div class="list-container">
          <div v-for="o in orders" :key="o.id" class="item-row glass-panel order-item">
            <div class="order-id">#{{ o.id }}</div>
            <div class="order-email">{{ o.email }}</div>
            <div class="order-total">₹ {{ o.total.toLocaleString() }}</div>
            <div class="order-date">{{ new Date(o.created_at).toLocaleDateString() }}</div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import api from "../services/api";

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
}

interface Order {
  id: number;
  email: string;
  total: number;
  created_at: string;
}

const products = ref<Product[]>([]);
const orders = ref<Order[]>([]);
const editingId = ref<number | null>(null);

const form = ref<{
  name: string;
  price: number;
  category: string;
  image: File | null;
}>({
  name: "",
  price: 0,
  category: "",
  image: null
});

const fetchProducts = async (): Promise<void> => {
  const res = await api.get<Product[]>("/products");
  products.value = res.data;
};

const fetchOrders = async (): Promise<void> => {
  const res = await api.get<Order[]>("/admin/orders");
  orders.value = res.data;
};

onMounted(() => {
  fetchProducts();
  fetchOrders();
});

const onFileChange = (e: Event): void => {
  const input = e.target as HTMLInputElement;
  if (input.files && input.files.length > 0) {
    form.value.image = input.files[0];
  }
};

const submit = async (): Promise<void> => {
  const fd = new FormData();
  fd.append("name", form.value.name);
  fd.append("price", String(form.value.price));
  fd.append("category", form.value.category);
  if (form.value.image) fd.append("image", form.value.image);

  if (editingId.value !== null) {
    await api.put(`/admin/products/${editingId.value}`, fd);
  } else {
    await api.post("/admin/products", fd);
  }
  resetForm();
  fetchProducts();
};

const edit = (p: Product): void => {
  editingId.value = p.id;
  form.value.name = p.name;
  form.value.price = p.price;
  form.value.category = p.category;
  form.value.image = null;
};

const cancelEdit = (): void => resetForm();

const remove = async (id: number): Promise<void> => {
  await api.delete(`/admin/products/${id}`);
  fetchProducts();
};

const resetForm = (): void => {
  editingId.value = null;
  form.value = { name: "", price: 0, category: "", image: null };
};
</script>

<style scoped>
/* --- CORE --- */
.admin-wrapper {
  min-height: 100vh;
  background-color: #DDD0C8;
  color: #323232;
  position: relative;
  overflow-x: hidden;
  padding-bottom: 100px;
}

.shape { position: absolute; pointer-events: none; border: 1px solid rgba(50,50,50,0.05); border-radius: 50%; }
.circle-accent { width: 500px; height: 500px; top: -100px; right: -100px; }

/* --- GLASS PANEL --- */
.glass-panel {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  padding: 30px;
  border-radius: 2px;
}
.glass-panel.dark { background: #323232; border: none; }

/* --- HEADER --- */
.admin-header { text-align: center; margin-bottom: 60px; }
.display-text { font-size: 3.5rem; font-weight: 300; }
.italic { font-style: italic; font-family: serif; }
.minimal-divider { width: 50px; height: 2px; background: #323232; margin: 30px auto; }

/* --- STATS --- */
.stat-card { text-align: center; padding: 40px; }
.stat-label { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 2px; display: block; margin-bottom: 10px; opacity: 0.7; }
.stat-value { font-size: 2rem; font-weight: 800; }
.text-beige { color: #DDD0C8; }

/* --- FORM --- */
.form-title { font-size: 1.2rem; font-weight: 800; text-transform: uppercase; letter-spacing: 2px; }
.minimal-divider-sm { width: 30px; height: 3px; background: #323232; margin: 15px 0 30px; }
.input-label { font-size: 0.6rem; text-transform: uppercase; letter-spacing: 2px; font-weight: 800; margin-bottom: 10px; }
.custom-input, .custom-select {
  width: 100%;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(50, 50, 50, 0.2);
  padding: 10px 0;
  color: #323232;
  font-weight: 700;
}
.custom-input:focus, .custom-select:focus { outline: none; border-bottom: 1px solid #323232; }
.custom-file-input { font-size: 0.8rem; padding: 10px 0; }

/* --- LISTS --- */
.section-subtitle { font-size: 1.5rem; font-weight: 300; margin-bottom: 30px; text-transform: uppercase; letter-spacing: 3px; }
.item-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; border-radius: 0; transition: transform 0.3s; }
.item-row:hover { transform: translateX(10px); background: rgba(255,255,255,0.3); }

.img-wrapper { width: 70px; height: 70px; background: white; padding: 5px; border: 1px solid rgba(50,50,50,0.1); }
.product-img { width: 100%; height: 100%; object-fit: contain; }
.item-name { font-size: 1.1rem; display: block; }
.item-meta { font-size: 0.75rem; opacity: 0.6; font-weight: 700; margin-top: 4px; }

/* --- ACTION BUTTONS --- */
.action-btn { background: transparent; border: none; font-size: 0.65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; cursor: pointer; padding: 5px 10px; }
.action-btn.edit { color: #323232; border-bottom: 1px solid #323232; }
.action-btn.delete { color: #970747; } /* Accent Red for delete */

/* --- ORDER ITEMS --- */
.order-item { font-size: 0.85rem; font-weight: 700; }
.order-id { opacity: 0.5; font-size: 0.7rem; }

/* --- GLOBAL BUTTONS --- */
.btn-primary { background: #323232; color: #DDD0C8; border: none; padding: 15px 40px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; font-size: 0.75rem; cursor: pointer; }
.btn-secondary { background: transparent; border: 1px solid #323232; color: #323232; padding: 15px 40px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; font-size: 0.75rem; cursor: pointer; }

/* --- ANIMATIONS --- */
.fade-in { animation: fadeIn 1s ease; }
.content-reveal { animation: slideUp 0.8s ease-out; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 768px) {
  .display-text { font-size: 2.2rem; }
  .item-row { flex-direction: column; align-items: flex-start; gap: 20px; }
}
</style>