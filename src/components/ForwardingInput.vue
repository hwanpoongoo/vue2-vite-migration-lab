<template>
  <label class="forwarding-input" data-migration-case="LISTENERS_MERGED_INTO_ATTRS">
    <span>Forwarded listener</span>
    <input v-bind="$attrs" v-on="$listeners" />
  </label>
</template>

<script>
export default {
  name: 'ForwardingInput',
  inheritAttrs: false
}
</script>
