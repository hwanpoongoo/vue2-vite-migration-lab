<template>
  <section class="mini-panel" data-migration-case="TRANSITION_GROUP_ROOT">
    <header>
      <strong>Transition group</strong>
      <span>no tag attr</span>
    </header>
    <transition-group name="list" class="legacy-transition-group">
      <span v-for="item in items" :key="item" class="moving-chip">{{ item }}</span>
    </transition-group>
    <button class="pill-button" type="button" @click="shuffle">shuffle</button>
  </section>
</template>

<script>
export default {
  name: 'TransitionGroupPanel',
  data() {
    return {
      items: ['alpha', 'beta', 'gamma']
    }
  },
  methods: {
    shuffle() {
      this.items = this.items.slice().reverse()
    }
  }
}
</script>
