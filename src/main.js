import Vue from 'vue'
import App from './App.vue'
import LegacyPlugin from './plugins/legacyPlugin'
import { mountLegacyConstructors } from './legacy-constructors'
import './styles.css'

Vue.config.productionTip = false
Vue.config.ignoredElements = ['legacy-meter', /^x-/]
Vue.config.keyCodes = {
  f1: 112
}

Vue.use(LegacyPlugin)

Vue.mixin({
  created() {
    if (this.$options.migrationCase) {
      this.$root.$emit('migration-case-created', this.$options.migrationCase)
    }
  }
})

Vue.prototype.$themeName = 'Vue 2 prototype theme'
Vue.prototype.$formatLabel = function formatLabel(value) {
  return `[legacy-format] ${value}`
}

Vue.component('global-button-counter', {
  data() {
    return {
      count: 0
    }
  },
  render(h) {
    return h(
      'button',
      {
        class: 'pill-button',
        attrs: {
          type: 'button',
          'data-migration-case': 'GLOBAL_API_COMPONENT_AND_IS_ATTR'
        },
        on: {
          click: () => {
            this.count += 1
          }
        }
      },
      [`Global component count ${this.count}`]
    )
  }
})

Vue.component('table-row-legacy', {
  props: {
    row: {
      type: Object,
      required: true
    }
  },
  render(h) {
    return h('tr', [
      h('td', this.row.name),
      h('td', this.row.status)
    ])
  }
})

Vue.directive('legacy-focus', {
  bind(el, binding, vnode) {
    el.dataset.directiveExpression = binding.expression || 'missing-expression'
    el.dataset.directiveVm = vnode.context && vnode.context.$options.name
    el.style.setProperty('--focus-ring', binding.value || '#2878d4')
  },
  inserted(el) {
    el.classList.add('legacy-directive-inserted')
  },
  update(el, binding) {
    el.dataset.previousDirectiveValue = binding.oldValue || ''
  },
  componentUpdated(el) {
    el.dataset.componentUpdated = 'true'
  },
  unbind(el) {
    el.dataset.unbound = 'true'
  }
})

Vue.filter('currency', function currency(value) {
  return `$${Number(value).toFixed(2)}`
})

const sharedState = Vue.observable({
  visits: 0,
  lastTick: 'not yet'
})

Vue.nextTick(() => {
  sharedState.lastTick = `Vue.nextTick with Vue ${Vue.version}`
})

const app = new Vue({
  el: '#app',
  data: {
    rootMountMode: 'root data declared as object'
  },
  render(h) {
    return h(App, {
      props: {
        sharedState
      }
    })
  }
})

mountLegacyConstructors(Vue)

export default app
