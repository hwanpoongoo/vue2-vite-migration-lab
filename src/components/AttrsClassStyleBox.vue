<template>
  <label class="attrs-box" data-migration-case="ATTRS_INCLUDES_CLASS_STYLE">
    <span>$attrs target</span>
    <input v-bind="$attrs" value="class/style behavior differs" />
  </label>
</template>

<script>
export default {
  name: 'AttrsClassStyleBox',
  inheritAttrs: false
}
</script>
