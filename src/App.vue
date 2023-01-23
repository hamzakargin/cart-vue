<script setup>
import { useCart } from './useCart';

const products = [
  { id: 1, name: 'Monstera', price: 24, light: 'Bright, indirect' },
  { id: 2, name: 'Pothos', price: 12, light: 'Low to bright' },
  { id: 3, name: 'Fern', price: 16, light: 'Shade' },
];

const { lines, count, total, add, takeOne, clear } = useCart();
</script>

<template>
  <div class="app">
    <h1>Plant Shop</h1>
    <div class="grid">
      <div v-for="p in products" :key="p.id" class="item">
        <strong>{{ p.name }}</strong>
        <small>{{ p.light }}</small>
        <span>${{ p.price }}</span>
        <button @click="add(p)">Add</button>
      </div>
    </div>
    <div class="cart">
      <h2>
        Cart (<span id="count">{{ count }}</span
        >)
      </h2>
      <p v-if="!count">Pick a plant to start.</p>
      <template v-else>
        <TransitionGroup id="lines" name="line" tag="ul">
          <li v-for="[id, line] in lines" :key="id">
            <span>{{ line.name }} × {{ line.qty }}</span>
            <button :aria-label="'Remove one ' + line.name" @click="takeOne(id)">−</button>
          </li>
        </TransitionGroup>
        <p class="total">
          Total: $<span id="total">{{ total }}</span>
        </p>
        <button class="clear" @click="clear">Empty cart</button>
      </template>
    </div>
  </div>
</template>
