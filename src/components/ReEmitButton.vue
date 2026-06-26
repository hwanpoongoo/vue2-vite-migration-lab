<template>
  <button
    class="pill-button"
    type="button"
    data-migration-case="EMITS_OPTION_DOUBLE_NATIVE_RISK"
    @click="$emit('click', $event)"
  >
    re-emit click without emits
  </button>
</template>

<script>
export default {
  name: 'ReEmitButton'
}
</script>
