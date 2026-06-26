<template>
  <section class="mini-panel" data-migration-case="OPTIONS_DATA_MERGE">
    <header>
      <strong>Mixin data merge</strong>
      <span>{{ user.name || 'name missing after Vue 3 shallow merge' }}</span>
    </header>
    <pre>{{ mergeSnapshot }}</pre>
  </section>
</template>

<script>
import userSettingsMixin from '../mixins/userSettingsMixin'

export default {
  name: 'DataMergePanel',
  mixins: [userSettingsMixin],
  data() {
    return {
      user: {
        id: 2
      },
      preferences: {
        density: 'compact'
      }
    }
  },
  computed: {
    mergeSnapshot() {
      return JSON.stringify(
        {
          user: this.user,
          preferences: this.preferences
        },
        null,
        2
      )
    }
  }
}
</script>
