<template>
  <nav class="navbar navbar-expand-lg premium-nav px-4 py-3 sticky-top">
    <div class="container-fluid">
      <RouterLink class="navbar-brand-editorial" to="/">
        STEPS <span class="italic-brand">PREMIUM</span>
      </RouterLink>

      <button class="navbar-toggler custom-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
        <span class="toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarContent">
        <ul class="navbar-nav ms-auto gap-4 align-items-center">
          <li class="nav-item">
            <RouterLink class="nav-link-premium" to="/">Home</RouterLink>
          </li>

          <li class="nav-item position-relative">
            <RouterLink class="nav-link-premium" to="/cart">
              Cart
              <span v-if="cartCount > 0" class="cart-dot">
                {{ cartCount }}
              </span>
            </RouterLink>
          </li>

          <template v-if="loggedIn">
            <li class="nav-item">
              <RouterLink class="nav-link-premium" to="/my-orders">
                Orders
              </RouterLink>
            </li>

            <li class="nav-item" v-if="isAdminUser">
              <RouterLink class="nav-link-premium admin-link" to="/admin">
                Archive
              </RouterLink>
            </li>

            <li class="nav-item ms-lg-2">
              <button class="logout-btn" @click="handleLogout">
                Logout
              </button>
            </li>
          </template>

          <template v-else>
            <li class="nav-item">
              <RouterLink class="nav-link-premium" to="/login">Sign In</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="signup-btn" to="/signup">Join</RouterLink>
            </li>
          </template>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, watchEffect } from "vue";
import { RouterLink, useRouter, useRoute } from "vue-router";
import { isLoggedIn, isAdmin, logout } from "../services/auth";
import { getCart } from "../services/cart";

const router = useRouter();
const route = useRoute();

const loggedIn = ref(isLoggedIn());
const isAdminUser = ref(isAdmin());
const cartCount = ref(0);

watchEffect(() => {
  route.path;
  loggedIn.value = isLoggedIn();
  isAdminUser.value = isAdmin();
  cartCount.value = getCart().reduce(
    (sum, item) => sum + item.quantity,
    0
  );
});

const handleLogout = () => {
  logout();
  router.push("/login");
};
</script>

<style scoped>
/* --- UPDATED NAV CONTAINER --- */
.premium-nav {
  /* This ensures the nav starts with a beige glass look, not dark */
  background: rgba(221, 208, 200, 0.85); 
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(50, 50, 50, 0.08);
  z-index: 1000;
  /* Smooth transition if you add scroll effects later */
  transition: background 0.4s ease, border 0.4s ease;
}

/* --- BRANDING --- */
.navbar-brand-editorial {
  font-family: 'Inter', sans-serif;
  font-weight: 800;
  font-size: 1.2rem;
  letter-spacing: 4px;
  color: #323232; /* Dark grey logo */
  text-decoration: none;
}

.italic-brand {
  font-family: serif;
  font-style: italic;
  font-weight: 400;
  letter-spacing: 1px;
}

/* --- NAV LINKS --- */
.nav-link-premium {
  color: #323232; /* Force dark grey text */
  text-decoration: none;
  font-size: 0.75rem;
  text-transform: uppercase;
  font-weight: 700;
  letter-spacing: 2px;
  position: relative;
  padding: 5px 0;
}

.nav-link-premium:hover {
  opacity: 0.6;
}

/* Active State Underline */
.router-link-active:not(.navbar-brand-editorial)::after {
  content: "";
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 1px;
  background: #323232;
}

/* --- CART DOT --- */
.cart-dot {
  background: #323232;
  color: #DDD0C8;
  font-size: 9px;
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  position: absolute;
  top: -5px;
  right: -15px;
}

/* --- BUTTONS --- */
.signup-btn {
  background: #323232;
  color: #DDD0C8;
  padding: 8px 24px;
  text-decoration: none;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.logout-btn {
  background: transparent;
  border: 1px solid rgba(50, 50, 50, 0.3);
  color: #323232;
  padding: 6px 16px;
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
}

/* --- MOBILE TOGGLER (Fixing visibility on light background) --- */
.custom-toggler {
  border: none;
}

.toggler-icon {
  display: block;
  width: 24px;
  height: 2px;
  background: #323232; /* Ensure the hamburger menu is dark grey */
  position: relative;
}

.toggler-icon::before, .toggler-icon::after {
  content: "";
  position: absolute;
  width: 24px;
  height: 2px;
  background: #323232;
  left: 0;
}

.toggler-icon::before { top: -8px; }
.toggler-icon::after { top: 8px; }

@media (max-width: 991px) {
  .navbar-collapse {
    background: #DDD0C8; /* Solid beige for mobile menu */
    padding: 30px;
    margin-top: 15px;
    border: 1px solid rgba(50, 50, 50, 0.1);
  }
}
</style>