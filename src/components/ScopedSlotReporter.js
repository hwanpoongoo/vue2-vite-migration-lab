export default {
  name: 'ScopedSlotReporter',
  render(h) {
    const scoped = this.$scopedSlots.default
      ? this.$scopedSlots.default({ fromReporter: 'from $scopedSlots' })
      : []

    return h(
      'section',
      {
        class: 'mini-panel',
        attrs: {
          'data-migration-case': 'SCOPED_SLOTS_UNIFICATION'
        }
      },
      [
        h('header', [
          h('strong', '$scopedSlots'),
          h('span', 'render fixture')
        ]),
        scoped
      ]
    )
  }
}
