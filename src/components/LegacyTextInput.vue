<template>
  <label class="field-row" data-migration-case="COMPONENT_V_MODEL_VALUE_INPUT">
    <span>value/input v-model</span>
    <input :value="value" @input="$emit('input', $event.target.value)" />
  </label>
</template>

<script>
export default {
  name: 'LegacyTextInput',
  props: {
    value: {
      type: String,
      default: ''
    }
  }
}
</script>
