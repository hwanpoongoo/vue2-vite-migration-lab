<template>
  <label class="field-row" data-migration-case="V_BIND_SYNC">
    <span>.sync title</span>
    <input :value="title" @input="$emit('update:title', $event.target.value)" />
  </label>
</template>

<script>
export default {
  name: 'LegacySyncEditor',
  props: {
    title: {
      type: String,
      default: ''
    }
  }
}
</script>
