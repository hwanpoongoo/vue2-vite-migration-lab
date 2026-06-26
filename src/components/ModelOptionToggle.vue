<template>
  <button
    class="pill-button"
    type="button"
    data-migration-case="COMPONENT_MODEL_OPTION"
    @click="$emit('change', !checked)"
  >
    model option: {{ checked ? 'on' : 'off' }}
  </button>
</template>

<script>
export default {
  name: 'ModelOptionToggle',
  model: {
    prop: 'checked',
    event: 'change'
  },
  props: {
    checked: {
      type: Boolean,
      default: false
    }
  }
}
</script>
