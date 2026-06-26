<template>
  <article class="hook-child" data-migration-case="LIFECYCLE_AND_VNODE_HOOK_EVENTS">
    vnode hook child count: {{ count }}
  </article>
</template>

<script>
export default {
  name: 'VNodeHookChild',
  props: {
    count: {
      type: Number,
      default: 0
    }
  },
  beforeDestroy() {
    window.__beforeDestroyHookSeen = true
  },
  destroyed() {
    window.__destroyedHookSeen = true
  }
}
</script>
