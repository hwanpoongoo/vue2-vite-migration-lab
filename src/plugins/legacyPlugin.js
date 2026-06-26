export default {
  install(Vue) {
    Vue.prototype.$legacyPluginPing = function legacyPluginPing() {
      return 'installed with Vue.use'
    }

    Vue.component('plugin-badge', {
      render(h) {
        return h(
          'span',
          {
            class: 'plugin-badge',
            attrs: {
              'data-migration-case': 'GLOBAL_API_USE'
            }
          },
          ['Plugin badge']
        )
      }
    })
  }
}
