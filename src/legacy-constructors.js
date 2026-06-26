export function mountLegacyConstructors(Vue) {
  const ProfileCtor = Vue.extend({
    props: {
      username: {
        type: String,
        required: true
      }
    },
    destroyed() {
      window.__legacyProfileDestroyed = true
    },
    render(h) {
      return h(
        'section',
        {
          class: 'constructor-card',
          attrs: {
            'data-migration-case': 'GLOBAL_EXTEND_AND_PROPS_DATA'
          }
        },
        [
          h('strong', 'Vue.extend + propsData'),
          h('span', ` mounted for ${this.username}`)
        ]
      )
    }
  })

  const profileMount = document.querySelector('#legacy-extend-mount')
  if (profileMount) {
    const profile = new ProfileCtor({
      propsData: {
        username: 'Evan-style fixture'
      }
    })
    profile.$mount(profileMount)
    window.__legacyProfile = profile
  }

  const DestroyCtor = Vue.extend({
    data() {
      return {
        destroyedAt: ''
      }
    },
    beforeDestroy() {
      this.destroyedAt = new Date().toISOString()
    },
    destroyed() {
      window.__manualDestroyAt = this.destroyedAt
    },
    render(h) {
      return h(
        'button',
        {
          class: 'constructor-card button-reset',
          attrs: {
            type: 'button',
            'data-migration-case': 'INSTANCE_DESTROY'
          },
          on: {
            click: () => this.$destroy()
          }
        },
        ['Manual $destroy fixture']
      )
    }
  })

  const destroyMount = document.querySelector('#legacy-destroy-mount')
  if (destroyMount) {
    const destroyVm = new DestroyCtor().$mount()
    destroyMount.appendChild(destroyVm.$el)
    window.__legacyDestroyVm = destroyVm
  }

  const state = {
    profile: {
      name: 'Ada'
    }
  }
  Vue.set(state.profile, 'role', 'admin')
  Vue.delete(state.profile, 'unused')
  window.__legacySetDeleteState = state

  const compileMount = document.querySelector('#legacy-compile-mount')
  if (compileMount && typeof Vue.compile === 'function') {
    const compiled = Vue.compile('<p class="constructor-card">Vue.compile full-build fixture</p>')
    new Vue({
      render: compiled.render,
      staticRenderFns: compiled.staticRenderFns
    }).$mount(compileMount)
  }
}
