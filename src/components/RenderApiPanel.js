export default {
  name: 'RenderApiPanel',
  data() {
    return {
      count: 0
    }
  },
  render(h) {
    return h(
      'section',
      {
        class: 'mini-panel',
        attrs: {
          'data-migration-case': 'RENDER_FUNCTION_API'
        }
      },
      [
        h('header', [
          h('strong', 'Render function'),
          h('span', `count ${this.count}`)
        ]),
        h('global-button-counter'),
        h('button', {
          class: 'pill-button',
          attrs: {
            type: 'button',
            id: 'nested-vnode-props'
          },
          domProps: {
            innerHTML: 'nested domProps/on click'
          },
          on: {
            click: () => {
              this.count += 1
            }
          }
        })
      ]
    )
  }
}
