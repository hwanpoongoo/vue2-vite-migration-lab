<template>
  <span class="child-badge">{{ label }}</span>
</template>

<script>
export default {
  name: 'ChildBadge',
  props: {
    label: {
      type: String,
      default: 'child'
    }
  },
  methods: {
    ping() {
      return `ping:${this.label}`
    }
  }
}
</script>
