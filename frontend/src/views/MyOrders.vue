<template>
  <div class="orders-wrapper">
    <div class="shape circle-top"></div>

    <div class="container py-5">
      <div class="orders-header fade-in">
        <h1 class="display-text">Order <span class="italic">History</span></h1>
        <p class="subtitle">Review your past acquisitions and curated selections.</p>
        <div class="minimal-divider"></div>
      </div>

      <div v-if="orders.length === 0" class="empty-orders-state glass-panel">
        <span class="empty-icon">◈</span>
        <p>No transactions found in your archive.</p>
        <router-link to="/" class="btn-primary mt-4">Begin Your Collection</router-link>
      </div>

      <div v-else class="orders-list content-reveal">
        <div
          v-for="order in orders"
          :key="order.id"
          class="order-card glass-panel"
          :class="{ 'is-expanded': expandedOrder === order.id }"
        >
          <div class="card-main-info">
            <div class="card-top">
              <div class="id-badge">Order ID: #{{ order.id }}</div>
              <div class="status-tag">Processing</div>
            </div>

            <div class="card-body">
              <div class="info-block">
                <span class="label">Total Investment</span>
                <span class="value">₹ {{ order.total.toLocaleString() }}</span>
              </div>
              
              <div class="info-block">
                <span class="label">Acquisition Date</span>
                <span class="value">{{ formatDate(order.created_at) }}</span>
              </div>
            </div>

            <div class="card-footer">
              <button class="btn-details" @click="toggleDetails(order.id)">
                {{ expandedOrder === order.id ? 'Close Details' : 'View Order Details' }}
              </button>
            </div>
          </div>

          <transition name="expand">
            <div v-if="expandedOrder === order.id" class="details-tray">
              <div class="tray-inner">
                <h6 class="tray-title">Transaction Summary</h6>
                <div class="tray-row">
                  <span>Shipping Method</span>
                  <span>Standard Boutique Delivery</span>
                </div>
                <div class="tray-row">
                  <span>Payment Status</span>
                  <span>Authenticated</span>
                </div>
                <div class="tray-row">
                  <span>Estimated Arrival</span>
                  <span>4-5 Business Days</span>
                </div>
                <p class="tray-note">A digital receipt has been dispatched to your registered email.</p>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import api from "../services/api";

const orders = ref<any[]>([]);
const expandedOrder = ref<number | null>(null);

onMounted(async () => {
  try {
    const res = await api.get("/orders/my");
    orders.value = res.data;
  } catch (error) {
    alert("Please login to view orders");
  }
});

const toggleDetails = (id: number) => {
  expandedOrder.value = expandedOrder.value === id ? null : id;
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
};
</script>

<style scoped>
.orders-wrapper {
  min-height: 100vh;
  background-color: #DDD0C8;
  color: #323232;
  position: relative;
  overflow: hidden;
  padding-bottom: 100px;
}

.shape {
  position: absolute;
  border: 1px solid rgba(50, 50, 50, 0.05);
  border-radius: 50%;
  pointer-events: none;
}
.circle-top { width: 600px; height: 600px; top: -300px; right: -200px; }

.orders-header { margin-bottom: 60px; text-align: center; }
.display-text { font-size: 3.5rem; font-weight: 300; letter-spacing: -1px; }
.italic { font-style: italic; font-family: serif; }
.minimal-divider { width: 50px; height: 2px; background: #323232; margin: 30px auto; }

.orders-list {
  max-width: 800px;
  margin: 0 auto;
}

.order-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  margin-bottom: 20px;
  border-radius: 2px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.order-card.is-expanded {
  background: rgba(255, 255, 255, 0.4);
  box-shadow: 20px 20px 0px rgba(50, 50, 50, 0.03);
}

.card-main-info { padding: 40px; }

.card-top {
  display: flex;
  justify-content: space-between;
  margin-bottom: 30px;
  border-bottom: 1px solid rgba(50, 50, 50, 0.1);
  padding-bottom: 15px;
}

.id-badge { font-weight: 800; font-size: 0.8rem; letter-spacing: 1px; }
.status-tag { font-size: 0.6rem; text-transform: uppercase; letter-spacing: 2px; background: #323232; color: #DDD0C8; padding: 4px 10px; }

.card-body { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
.label { font-size: 0.65rem; text-transform: uppercase; letter-spacing: 1.5px; opacity: 0.6; display: block; }
.value { font-weight: 700; font-size: 1.1rem; }

.btn-details {
  background: transparent;
  border: 1px solid #323232;
  color: #323232;
  width: 100%;
  padding: 12px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  cursor: pointer;
}

/* --- TRAY ANIMATION --- */
.details-tray {
  background: rgba(50, 50, 50, 0.03);
  border-top: 1px solid rgba(50, 50, 50, 0.05);
}

.tray-inner { padding: 30px 40px; }
.tray-title { font-size: 0.8rem; font-weight: 800; text-transform: uppercase; margin-bottom: 20px; color: #323232; }
.tray-row { display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.9rem; border-bottom: 1px dashed rgba(50,50,50,0.1); padding-bottom: 5px; }
.tray-note { font-size: 0.75rem; font-style: italic; margin-top: 20px; opacity: 0.6; }

.expand-enter-active, .expand-leave-active { transition: all 0.4s ease; max-height: 300px; }
.expand-enter-from, .expand-leave-to { max-height: 0; opacity: 0; }

@media (max-width: 768px) {
  .display-text { font-size: 2.5rem; }
  .card-body { grid-template-columns: 1fr; }
}
</style>  