<template>
  <label class="field-row" data-migration-case="CUSTOM_DIRECTIVE_HOOKS">
    <span>custom directive</span>
    <input v-legacy-focus="focusColor" v-model="message" />
  </label>
</template>

<script>
export default {
  name: 'DirectiveProbe',
  data() {
    return {
      focusColor: '#2878d4',
      message: 'binding.expression is visible in Vue 2'
    }
  }
}
</script>
