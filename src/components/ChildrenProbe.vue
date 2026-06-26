<template>
  <section class="mini-panel" data-migration-case="INSTANCE_CHILDREN">
    <header>
      <strong>$children probe</strong>
      <span>{{ childCount }} direct child</span>
    </header>
    <child-badge label="owned child component" />
    <p>{{ firstPing }}</p>
  </section>
</template>

<script>
import ChildBadge from './ChildBadge.vue'

export default {
  name: 'ChildrenProbe',
  components: {
    ChildBadge
  },
  data() {
    return {
      childCount: 0,
      firstPing: 'pending'
    }
  },
  mounted() {
    this.childCount = this.$children.length
    this.firstPing = this.$children[0] ? this.$children[0].ping() : 'none'
  }
}
</script>
