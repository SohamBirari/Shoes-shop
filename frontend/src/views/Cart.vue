<template>
  <div class="cart-wrapper">
    <div class="shape circle-1"></div>

    <div class="container py-5">
      <div class="cart-header fade-in">
        <h1 class="display-text">Your <span class="italic">Shopping Bag</span></h1>
        <div class="minimal-divider"></div>
      </div>

      <div v-if="cart.length === 0" class="empty-state glass-card">
        <div class="icon">○</div>
        <p>Your collection is currently empty.</p>
        <router-link to="/" class="btn-primary mt-3">Back to Shop</router-link>
      </div>

      <div v-else class="row g-5 content-reveal">
        <div class="col-lg-8">
          <div
            v-for="item in cart"
            :key="item.id"
            class="cart-item-row"
          >
            <div class="item-info">
              <h5 class="item-name">{{ item.name }}</h5>
              <p class="item-meta">Quantity: {{ item.quantity }}</p>
            </div>
            
            <div class="item-price-section text-end">
              <p class="item-price">₹ {{ item.price.toLocaleString() }}</p>
              <button class="remove-link" @click="remove(item.id)">
                Remove
              </button>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="summary-panel glass-card">
            <h4 class="summary-title">Summary</h4>
            <div class="summary-divider"></div>
            
            <div class="summary-row">
              <span>Subtotal</span>
              <span>₹ {{ total.toLocaleString() }}</span>
            </div>
            <div class="summary-row">
              <span>Shipping</span>
              <span class="text-uppercase small">Complimentary</span>
            </div>
            
            <div class="summary-row total-row">
              <span>Total</span>
              <span class="total-amount">₹ {{ total.toLocaleString() }}</span>
            </div>

            <button class="btn-checkout w-100 mt-4" @click="openCheckout">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>

      <Transition name="fade">
        <div v-if="successMessage" class="success-overlay">
          <div class="success-card glass-card">
            <span class="success-icon">◈</span>
            <h4>Thank You</h4>
            <p>{{ successMessage }}</p>
            <button class="btn-primary" @click="successMessage = ''">Continue Shopping</button>
          </div>
        </div>
      </Transition>
    </div>

    <Transition name="fade">
      <div v-if="showCheckout" class="checkout-overlay">
        <div class="checkout-modal glass-card">
          <h4 class="modal-title">Confirm Order</h4>
          <p class="modal-amount">Total: ₹ {{ total.toLocaleString() }}</p>

          <p class="demo-notice">
            This is a secure checkout demonstration. 
            No payment details are required at this stage.
          </p>

          <div class="modal-actions">
            <button class="btn-primary" @click="placeOrder">
              Place Order
            </button>
            <button class="btn-secondary" @click="closeCheckout">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import api from "../services/api";
import { getCart, removeFromCart, clearCart } from "../services/cart";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const cart = ref<CartItem[]>([]);
const showCheckout = ref(false);
const successMessage = ref("");

onMounted(() => {
  cart.value = getCart();
});

const remove = (id: number): void => {
  removeFromCart(id);
  cart.value = getCart();
};

const total = computed<number>(() =>
  cart.value.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
);

const openCheckout = (): void => {
  showCheckout.value = true;
};

const closeCheckout = (): void => {
  showCheckout.value = false;
};

const placeOrder = async (): Promise<void> => {
  try {
    await api.post("/orders", {
      total: total.value
    });

    clearCart();
    cart.value = [];
    showCheckout.value = false;

    successMessage.value = "Order placed successfully & will be delivered in 4-5 working days!";
  } catch (error) {
    alert("Please login to place order");
  }
};
</script>

<style scoped>
/* --- FOUNDATION --- */
.cart-wrapper {
  min-height: 100vh;
  background-color: #DDD0C8;
  color: #323232;
  position: relative;
  overflow: hidden;
}

.shape {
  position: absolute;
  border: 1px solid rgba(50, 50, 50, 0.05);
  border-radius: 50%;
  pointer-events: none;
}
.circle-1 { width: 500px; height: 500px; top: -200px; left: -100px; }

/* --- HEADER --- */
.cart-header {
  margin-bottom: 60px;
  text-align: center;
}

.display-text {
  font-size: 3.5rem;
  font-weight: 300;
  letter-spacing: -1px;
}

.italic { font-style: italic; font-family: serif; }

.minimal-divider {
  width: 40px;
  height: 2px;
  background: #323232;
  margin: 20px auto;
}

/* --- CART ITEMS --- */
.cart-item-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30px 0;
  border-bottom: 1px solid rgba(50, 50, 50, 0.1);
  animation: slideLeft 0.5s ease-out;
}

.item-name {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 5px;
}

.item-meta {
  font-size: 0.85rem;
  opacity: 0.6;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.item-price {
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 5px;
}

.remove-link {
  background: none;
  border: none;
  color: #323232;
  font-size: 0.75rem;
  text-decoration: underline;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  opacity: 0.5;
  transition: opacity 0.3s;
}

.remove-link:hover { opacity: 1; }

/* --- SUMMARY PANEL --- */
.glass-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  padding: 40px;
  border-radius: 2px;
}

.summary-title {
  font-size: 1.5rem;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.summary-divider {
  height: 1px;
  background: rgba(50, 50, 50, 0.1);
  margin: 20px 0;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  font-size: 0.95rem;
}

.total-row {
  margin-top: 30px;
  font-weight: 800;
  border-top: 1px solid #323232;
  padding-top: 20px;
}

.total-amount {
  font-size: 1.4rem;
}

/* --- BUTTONS --- */
.btn-primary, .btn-checkout {
  background: #323232;
  color: #DDD0C8;
  border: none;
  padding: 18px;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  cursor: pointer;
  transition: 0.3s;
}

.btn-primary:hover, .btn-checkout:hover {
  background: #000;
  box-shadow: 10px 10px 0 rgba(50,50,50,0.05);
}

.btn-secondary {
  background: transparent;
  border: 1px solid #323232;
  color: #323232;
  padding: 18px;
  text-transform: uppercase;
  font-size: 0.8rem;
  letter-spacing: 2px;
  font-weight: 700;
}

/* --- OVERLAYS & MODALS --- */
.checkout-overlay, .success-overlay {
  position: fixed;
  inset: 0;
  background: rgba(221, 208, 200, 0.9); /* Beige Tint Overlay */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
}

.checkout-modal, .success-card {
  max-width: 450px;
  width: 100%;
  text-align: center;
  box-shadow: 30px 30px 0px rgba(50, 50, 50, 0.05);
}

.modal-amount {
  font-size: 1.5rem;
  font-weight: 800;
  margin: 20px 0;
}

.demo-notice {
  font-size: 0.8rem;
  opacity: 0.6;
  margin-bottom: 30px;
}

.modal-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.success-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 20px;
}

/* --- ANIMATIONS --- */
.fade-in { animation: fadeIn 1s ease; }
.content-reveal { animation: slideUp 0.8s ease-out forwards; }

@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
@keyframes slideLeft { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }

.fade-enter-active, .fade-leave-active { transition: opacity 0.5s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 991px) {
  .display-text { font-size: 2.5rem; }
  .summary-panel { margin-top: 40px; }
}
</style>