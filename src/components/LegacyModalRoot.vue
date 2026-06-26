<template>
  <transition name="modal-fade">
    <div class="legacy-modal" data-migration-case="TRANSITION_AS_ROOT">
      <slot />
    </div>
  </transition>
</template>

<script>
export default {
  name: 'LegacyModalRoot'
}
</script>
