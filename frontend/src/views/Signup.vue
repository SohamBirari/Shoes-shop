<template>
  <div class="auth-wrapper">
    <div class="shape circle-bg"></div>
    <div class="shape line-bg"></div>

    <div class="container d-flex justify-content-center align-items-center min-vh-100">
      <div class="login-panel glass-card fade-in">
        <div class="brand-section">
          <span class="editorial-label">Membership Registry</span>
          <h2 class="display-text">Create <span class="italic">Account</span></h2>
          <div class="minimal-divider"></div>
        </div>

        <div class="form-section">
          <div class="input-group">
            <label>Full Name</label>
            <input
              v-model="name"
              type="text"
              class="custom-input"
              placeholder="Your Name"
            />
          </div>

          <div class="input-group">
            <label>Email Address</label>
            <input
              v-model="email"
              type="email"
              class="custom-input"
              placeholder="name@example.com"
            />
          </div>

          <div class="input-group">
            <label>Password</label>
            <input
              v-model="password"
              type="password"
              class="custom-input"
              placeholder="••••••••"
            />
          </div>

          <button class="btn-login" @click="handleSignup">
            Join the Collection
          </button>

          <TransitionGroup name="fade">
            <p v-if="error" key="error" class="error-text">
              {{ error }}
            </p>
            <p v-if="success" key="success" class="success-text">
              {{ success }}
            </p>
          </TransitionGroup>
        </div>

        <div class="panel-footer">
          <p>Already a member? <router-link to="/login" class="accent-link">Sign In</router-link></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import api from "../services/api";
import { useRouter } from "vue-router";

const name = ref("");
const email = ref("");
const password = ref("");
const error = ref("");
const success = ref("");
const router = useRouter();

const handleSignup = async () => {
  error.value = "";
  success.value = "";

  try {
    await api.post("/auth/signup", {
      name: name.value,
      email: email.value,
      password: password.value
    });

    success.value = "Registration successful. Welcome to the boutique.";

    setTimeout(() => {
      router.push("/login");
    }, 1500);
  } catch (err: any) {
    error.value = err.response?.data?.message || "Registration encountered an error.";
  }
};
</script>

<style scoped>
/* --- FOUNDATION --- */
.auth-wrapper {
  min-height: 100vh;
  background-color: #DDD0C8;
  color: #323232;
  position: relative;
  overflow: hidden;
}

/* --- BACKGROUND DECOR --- */
.shape {
  position: absolute;
  pointer-events: none;
  border: 1px solid rgba(50, 50, 50, 0.05);
}
.circle-bg { width: 600px; height: 600px; border-radius: 50%; top: -200px; left: -100px; }
.line-bg { width: 1px; height: 100vh; left: 15%; top: 0; opacity: 0.1; background: #323232; }

/* --- PANEL STYLING --- */
.login-panel {
  width: 100%;
  max-width: 450px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  padding: 60px 40px;
  border-radius: 2px;
  box-shadow: 30px 30px 0px rgba(50, 50, 50, 0.03);
  z-index: 10;
}

.brand-section { text-align: center; margin-bottom: 40px; }
.editorial-label { font-size: 0.7rem; letter-spacing: 4px; text-transform: uppercase; font-weight: 700; display: block; margin-bottom: 10px; opacity: 0.6; }
.display-text { font-size: 2.8rem; font-weight: 300; letter-spacing: -1px; }
.italic { font-style: italic; font-family: serif; }
.minimal-divider { width: 40px; height: 2px; background: #323232; margin: 20px auto; }

/* --- FORM ELEMENTS --- */
.input-group { margin-bottom: 25px; }
.input-group label { display: block; font-size: 0.65rem; text-transform: uppercase; letter-spacing: 2px; font-weight: 800; margin-bottom: 8px; opacity: 0.8; }

.custom-input {
  width: 100%;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(50, 50, 50, 0.2);
  padding: 10px 0;
  color: #323232;
  font-size: 1rem;
  transition: all 0.3s ease;
}
.custom-input:focus { outline: none; border-bottom: 1px solid #323232; }

/* --- BUTTONS --- */
.btn-login {
  width: 100%;
  background: #323232;
  color: #DDD0C8;
  border: none;
  padding: 18px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 3px;
  font-size: 0.75rem;
  margin-top: 20px;
  cursor: pointer;
  transition: 0.3s ease;
}
.btn-login:hover { background: #000; box-shadow: 10px 10px 0 rgba(50, 50, 50, 0.1); }

/* --- STATUS TEXT --- */
.error-text { color: #970747; font-size: 0.8rem; text-align: center; margin-top: 20px; font-weight: 600; }
.success-text { color: #323232; font-size: 0.8rem; text-align: center; margin-top: 20px; font-weight: 700; font-style: italic; }

.panel-footer { margin-top: 40px; text-align: center; font-size: 0.75rem; opacity: 0.6; }
.accent-link { text-decoration: underline; cursor: pointer; font-weight: 700; color: #323232; }

/* --- ANIMATIONS --- */
.fade-in { animation: fadeIn 1s ease-out; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

.fade-enter-active, .fade-leave-active { transition: opacity 0.4s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>