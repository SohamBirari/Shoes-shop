<template>
  <div class="glass p-3 h-100 text-white d-flex flex-column product-card">

    <!-- IMAGE -->
    <div class="image-box mb-3">
      <img
        :src="imageUrl"
        alt="Shoe"
        class="product-image"
      />
    </div>

    <!-- CONTENT -->
    <h5>{{ product.name }}</h5>
    <p>₹ {{ product.price }}</p>

    <button class="btn btn-light w-100 mt-auto" @click="handleAddToCart">
      Add to Cart
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { addToCart } from "../services/cart";

const props = defineProps<{
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
  };
}>();

const imageUrl = computed(() => {
  return props.product.image
    ? `http://localhost:3000/uploads/${props.product.image}`
    : "https://via.placeholder.com/300x200?text=Shoe";
});

const handleAddToCart = () => {
  addToCart(props.product);
  alert("Added to cart");
};
</script>

<style scoped>
/* CARD BASE */
.card {
  background: var(--glass-bg);
  border-radius: 20px;
  box-shadow: var(--card-shadow);
  transition:
    transform 0.35s ease,
    box-shadow 0.35s ease,
    background 0.35s ease;
  overflow: hidden;
}

/* CARD HOVER LIFT */
.card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
}

/* IMAGE ZOOM */
.card img {
  transition: transform 0.4s ease;
}

.card:hover img {
  transform: scale(1.08);
}

/* BUTTON POLISH */
.card .btn {
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.card .btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
}


/* Image box */
.image-box {
  height: 200px;
  background: white;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.product-image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
</style>
