<template functional>
  <component
    :is="'h' + props.level"
    class="functional-template"
    data-migration-case="FUNCTIONAL_SFC_TEMPLATE"
    v-bind="attrs"
    v-on="listeners"
  >
    <slot />
  </component>
</template>

<script>
export default {
  name: 'FunctionalTemplate',
  props: {
    level: {
      type: Number,
      default: 4
    }
  }
}
</script>
