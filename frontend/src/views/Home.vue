<template>
  <div class="home-wrapper">
    <div class="shape circle-1"></div>
    <div class="shape circle-2"></div>

    <div class="promo-bar">
      <span>Complimentary Worldwide Shipping on All Premium Orders</span>
    </div>

    <section class="hero-container fade-in">
      <div class="hero-glass">
        <div class="editorial-badge">Collection 2026</div>
        <h1 class="hero-title">Engineering <br/> <span class="italic">Pure Comfort</span></h1>
        <p class="hero-subtitle">
          Merging architectural silhouettes with sustainable craftsmanship. 
          Designed for those who walk the path of elegance.
        </p>
        <div class="hero-btns">
          <button class="btn-primary" @click="scrollToSection('men')">Shop Men</button>
          <button class="btn-primary" @click="scrollToSection('women')">Shop Women</button>
        </div>
      </div>
    </section>

    <div class="container">
      <div class="value-props">
        <div class="prop-item">
          <span class="icon">◈</span>
          <p>Handcrafted Italian Leather</p>
        </div>
        <div class="prop-item">
          <span class="icon">◈</span>
          <p>2-Year Comfort Guarantee</p>
        </div>
        <div class="prop-item">
          <span class="icon">◈</span>
          <p>Sustainable Production</p>
        </div>
      </div>

      <div v-if="loading" class="loader-wrapper">
        <div class="custom-spinner"></div>
        <p class="loading-text">Curating your selection...</p>
      </div>

      <div v-else class="content-reveal">
        <section class="product-group" ref="menSection">
          <div class="group-header">
            <h2 class="group-title">The Men's Line</h2>
            <p class="group-desc">Precision meets performance.</p>
          </div>
          <div class="row g-5">
            <div class="col-md-4" v-for="p in menProducts" :key="p.id">
              <ProductCard :product="p" class="luxury-card" />
            </div>
          </div>
        </section>

        <section class="product-group mt-10" ref="womenSection">
          <div class="group-header">
            <h2 class="group-title">The Women's Line</h2>
            <p class="group-desc">Grace in every step.</p>
          </div>
          <div class="row g-5">
            <div class="col-md-4" v-for="p in womenProducts" :key="p.id">
              <ProductCard :product="p" class="luxury-card" />
            </div>
          </div>
        </section>
      </div>
    </div>

    <footer class="minimal-footer">
      <p>&copy; 2026 STEPS PREMIUM. ALL RIGHTS RESERVED.</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import api from "../services/api";
import ProductCard from "../components/ProductCard.vue";

/* --- STATE --- */
const menProducts = ref<any[]>([]);
const womenProducts = ref<any[]>([]);
const loading = ref(true);

/* --- TEMPLATE REFS FOR SCROLLING --- */
const menSection = ref<HTMLElement | null>(null);
const womenSection = ref<HTMLElement | null>(null);

/* --- LOGIC --- */
onMounted(async () => {
  // Logic remains untouched as requested
  const menRes = await api.get("/products?category=men");
  const womenRes = await api.get("/products?category=women");

  menProducts.value = menRes.data;
  womenProducts.value = womenRes.data;
  loading.value = false;
});

/* --- NAVIGATION LOGIC --- */
const scrollToSection = (gender: 'men' | 'women') => {
  const target = gender === 'men' ? menSection.value : womenSection.value;
  if (target) {
    target.scrollIntoView({ 
      behavior: 'smooth', 
      block: 'start' 
    });
  }
};
</script>

<style scoped>
/* --- CORE STYLES --- */
.home-wrapper {
  min-height: 100vh;
  background-color: #DDD0C8; /* Beige Base */
  color: #323232; /* Charcoal Text */
  font-family: 'Inter', sans-serif;
  overflow-x: hidden;
  scroll-behavior: smooth;
}

/* --- DECORATIVE ELEMENTS --- */
.promo-bar {
  background: #323232;
  color: #DDD0C8;
  text-align: center;
  padding: 8px 0;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.shape {
  position: absolute;
  border: 1px solid rgba(50, 50, 50, 0.05);
  border-radius: 50%;
  pointer-events: none;
}
.circle-1 { width: 400px; height: 400px; top: -100px; right: -100px; }
.circle-2 { width: 300px; height: 300px; bottom: 20%; left: -50px; }

/* --- HERO SECTION --- */
.hero-glass {
  margin: 60px auto;
  max-width: 900px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 100px 40px;
  border-radius: 2px;
  text-align: center;
  box-shadow: 20px 20px 0px rgba(50, 50, 50, 0.03);
}

.editorial-badge {
  font-size: 0.7rem;
  letter-spacing: 4px;
  text-transform: uppercase;
  margin-bottom: 20px;
  border-bottom: 1px solid #323232;
  display: inline-block;
  padding-bottom: 5px;
}

.hero-title {
  font-size: 4.5rem;
  font-weight: 300;
  line-height: 1;
}

.italic { font-style: italic; font-family: serif; font-weight: 400; }

.hero-btns {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 40px;
}

/* --- VALUE PROPS --- */
.value-props {
  display: flex;
  justify-content: space-around;
  padding: 60px 0;
  border-top: 1px solid rgba(50, 50, 50, 0.1);
  border-bottom: 1px solid rgba(50, 50, 50, 0.1);
  margin-bottom: 80px;
}

.prop-item {
  text-align: center;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.icon { font-size: 1.2rem; display: block; margin-bottom: 10px; }

/* --- PRODUCT GROUPS --- */
.product-group {
  margin-bottom: 100px;
  scroll-margin-top: 120px; /* Space for the navbar when scrolling */
}

.group-header {
  margin-bottom: 60px;
}

.group-title {
  font-size: 2.5rem;
  font-weight: 300;
}

.group-desc {
  font-size: 0.9rem;
  opacity: 0.6;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.mt-10 { margin-top: 100px; }

/* --- CARD INTERACTION --- */
.luxury-card {
  transition: all 0.5s cubic-bezier(0.19, 1, 0.22, 1);
}

.luxury-card:hover {
  transform: translateY(-15px) scale(1.02);
}

/* Fix for inner text visibility (Prices & Names) */
.luxury-card :deep(h3), 
.luxury-card :deep(.product-name),
.luxury-card :deep(.price),
.luxury-card :deep(.name) {
  color: #323232 !important;
  font-family: inherit;
  margin-top: 15px;
  font-weight: 700;
}

/* --- LOADER --- */
.loader-wrapper {
  text-align: center;
  padding: 100px 0;
}

.custom-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(50, 50, 50, 0.1);
  border-top-color: #323232;
  border-radius: 50%;
  margin: 0 auto 20px;
  animation: spin 1s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

/* --- BUTTONS --- */
.btn-primary {
  background: #323232;
  color: #DDD0C8;
  border: none;
  padding: 15px 40px;
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 2px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.btn-primary:hover {
  background: #000;
  letter-spacing: 3px;
}

/* --- FOOTER --- */
.minimal-footer {
  text-align: center;
  padding: 60px 0;
  border-top: 1px solid rgba(50, 50, 50, 0.05);
  font-size: 0.65rem;
  letter-spacing: 3px;
  opacity: 0.5;
}

/* --- ANIMATIONS --- */
.fade-in { animation: fadeIn 1.5s ease; }
.content-reveal { animation: slideUp 1s ease-out; }

@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideUp { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 768px) {
  .hero-title { font-size: 3rem; }
  .hero-btns { flex-direction: column; }
  .value-props { flex-direction: column; gap: 30px; }
}
</style>