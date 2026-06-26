<template>
  <section class="mini-panel" data-migration-case="PROPS_DEFAULT_THIS">
    <header>
      <strong>Prop default this</strong>
      <span>{{ theme }}</span>
    </header>
    <p>{{ label }}</p>
  </section>
</template>

<script>
export default {
  name: 'PropsDefaultThis',
  props: {
    theme: {
      type: String,
      default() {
        return this.$themeName
      }
    },
    label: {
      type: String,
      default() {
        return this.$formatLabel('default factory can access this in Vue 2')
      }
    }
  }
}
</script>
