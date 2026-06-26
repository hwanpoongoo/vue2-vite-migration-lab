<template>
  <button class="pill-button" type="button" @click="$emit('accepted')">
    <slot />
  </button>
</template>

<script>
export default {
  name: 'NativeProxyButton',
  props: {
    label: {
      type: String,
      default: ''
    }
  }
}
</script>
