<template>
  <main class="app-shell">
    <section class="top-strip">
      <img src="/migration-map.svg" alt="" class="map-mark" />
      <div>
        <h1>Vue 2.7.14 Migration Lab</h1>
        <p>
          Vite 4.4.5 기반 샘플. Vue 3.5.31 마이그레이션 탐지용 레거시 패턴을 한곳에 모았습니다.
        </p>
      </div>
      <plugin-badge />
    </section>

    <section class="status-grid">
      <article>
        <strong>Observable</strong>
        <span>{{ sharedState.visits }} visits</span>
        <small>{{ sharedState.lastTick }}</small>
      </article>
      <article>
        <strong>Filter</strong>
        <span>{{ accountBalance | currency }}</span>
        <small data-migration-case="FILTERS">template pipe filter</small>
      </article>
      <article>
        <strong>Prototype</strong>
        <span>{{ $legacyPluginPing() }}</span>
        <small>{{ $formatLabel('global prototype') }}</small>
      </article>
    </section>

    <section class="case-section">
      <header>
        <h2>Template directives</h2>
        <button class="pill-button" type="button" @click="sharedState.visits += 1">
          bump observable
        </button>
      </header>

      <div class="case-grid">
        <article class="case-card">
          <h3>v-model, .sync, model option</h3>
          <legacy-text-input v-model="pageTitle" />
          <legacy-sync-editor :title.sync="syncTitle" />
          <model-option-toggle v-model="toggleState" />
          <p>{{ pageTitle }} / {{ syncTitle }} / {{ toggleState ? 'checked' : 'unchecked' }}</p>
        </article>

        <article class="case-card">
          <h3>key and v-if/v-for</h3>
          <div data-migration-case="KEY_SAME_BRANCH_REUSE">
            <input v-if="reuseLogin" key="shared-field" placeholder="email branch" />
            <input v-else key="shared-field" placeholder="username branch" />
          </div>
          <button class="pill-button" type="button" @click="reuseLogin = !reuseLogin">
            toggle branch
          </button>
          <ul data-migration-case="V_IF_V_FOR_PRECEDENCE">
            <li v-for="task in tasks" v-if="task.visible" :key="task.id">
              {{ task.label }}
            </li>
          </ul>
          <div class="inline-pairs" data-migration-case="TEMPLATE_V_FOR_KEY_PLACEMENT">
            <template v-for="entry in keyedEntries">
              <strong :key="'name-' + entry.id">{{ entry.name }}</strong>
              <span :key="'value-' + entry.id">{{ entry.value }}</span>
            </template>
          </div>
        </article>

        <article class="case-card">
          <h3>v-bind and v-on</h3>
          <button
            id="literal-id"
            class="pill-button"
            type="button"
            data-migration-case="V_BIND_OBJECT_ORDER"
            v-bind="{ id: bindOverrideId, 'aria-label': 'object id becomes order-sensitive' }"
          >
            inspect id
          </button>
          <native-proxy-button
            data-migration-case="V_ON_NATIVE"
            @accepted="recordEvent('accepted emit')"
            @click.native="recordEvent('native click')"
          >
            .native listener
          </native-proxy-button>
          <re-emit-button @click="recordEvent('re-emitted click')" />
          <p>{{ eventLog.join(' | ') || 'no event yet' }}</p>
        </article>

        <article class="case-card">
          <h3>keyboard and attributes</h3>
          <input
            class="wide-input"
            placeholder="Enter or F1"
            data-migration-case="V_ON_KEYCODE_MODIFIER"
            @keyup.13="recordEvent('keyCode enter')"
            @keyup.f1="recordEvent('custom keyCode f1')"
          />
          <button
            class="pill-button"
            type="button"
            data-migration-case="ATTR_FALSE_VALUE"
            :aria-selected="false"
            :draggable="null"
            :spellcheck="null"
          >
            coerced attributes
          </button>
        </article>
      </div>
    </section>

    <section class="case-section">
      <header>
        <h2>Components and render functions</h2>
        <button class="pill-button" type="button" @click="showHookChild = !showHookChild">
          toggle hook child
        </button>
      </header>

      <div class="case-grid">
        <article class="case-card">
          <h3>Functional and async</h3>
          <legacy-functional :level="4">functional: true render component</legacy-functional>
          <functional-template :level="4">functional SFC template</functional-template>
          <component :is="AsyncFactoryCard" data-migration-case="ASYNC_COMPONENT_FACTORY" />
          <component :is="AsyncOptionsCard" data-migration-case="ASYNC_COMPONENT_OPTIONS" />
        </article>

        <render-api-panel />

        <scoped-slot-reporter>
          <template slot-scope="{ fromReporter }">
            <p>{{ fromReporter }} using slot-scope</p>
          </template>
        </scoped-slot-reporter>

        <article class="case-card">
          <h3>$attrs, $listeners</h3>
          <forwarding-input
            id="forwarded-input"
            class="external-forward-class"
            style="color: #084c61"
            placeholder="listener forwarded through $listeners"
            @input="recordEvent('forwarded input')"
          />
          <attrs-class-style-box
            id="attrs-demo"
            class="external-attrs-class"
            style="border-color: #cc3344"
          />
        </article>
      </div>
    </section>

    <section class="case-section">
      <header>
        <h2>Removed APIs and lifecycle</h2>
        <button class="pill-button" type="button" @click="emitGlobalEvent">
          emit from parent
        </button>
      </header>

      <div class="case-grid">
        <event-bus-listener />
        <children-probe />
        <props-default-this />
        <directive-probe />

        <article class="case-card" data-migration-case="SET_DELETE">
          <h3>$set / $delete</h3>
          <div class="button-row">
            <button class="pill-button" type="button" @click="$set(legacyRecord, 'note', 'added with $set')">
              $set
            </button>
            <button class="pill-button" type="button" @click="$delete(legacyRecord, 'note')">
              $delete
            </button>
          </div>
          <pre>{{ legacyRecord }}</pre>
        </article>

        <article class="case-card" data-migration-case="INLINE_TEMPLATE">
          <h3>inline-template</h3>
          <inline-template-shell inline-template :parent-msg="pageTitle">
            <div class="inline-template-body">
              <strong>{{ childMessage }}</strong>
              <span>{{ parentMsg }}</span>
            </div>
          </inline-template-shell>
        </article>

        <article class="case-card">
          <h3>custom elements and is</h3>
          <legacy-meter value="72" label="ignored custom element"></legacy-meter>
          <button is="global-button-counter"></button>
          <table class="legacy-table" data-migration-case="IS_ATTR_ON_NATIVE_ELEMENT">
            <tbody>
              <tr v-for="row in tableRows" :key="row.id" is="table-row-legacy" :row="row"></tr>
            </tbody>
          </table>
        </article>

        <article class="case-card">
          <h3>VNode hook events</h3>
          <v-node-hook-child
            v-if="showHookChild"
            :count="tasks.length"
            @hook:updated="recordEvent('hook:updated')"
            @hook:destroyed="recordEvent('hook:destroyed')"
          />
          <button class="pill-button" type="button" @click="tasks.push({ id: Date.now(), label: 'new', visible: true })">
            update child
          </button>
        </article>
      </div>
    </section>

    <section class="case-section">
      <header>
        <h2>Other behavior changes</h2>
        <button class="pill-button" type="button" @click="showModal = !showModal">
          toggle modal
        </button>
      </header>

      <div class="case-grid">
        <array-watch-panel />
        <data-merge-panel />
        <transition-group-panel />

        <article class="case-card" data-migration-case="TRANSITION_CLASS_RENAME">
          <h3>Transition classes</h3>
          <transition
            name="fade"
            enter-class="fade-enter"
            leave-class="fade-leave"
          >
            <p v-if="showTransitionText">Vue 2 transition class names</p>
          </transition>
          <button class="pill-button" type="button" @click="showTransitionText = !showTransitionText">
            toggle text
          </button>
        </article>

        <article class="case-card" data-migration-case="TRANSITION_AS_ROOT_USAGE">
          <h3>Transition as component root</h3>
          <legacy-modal-root v-if="showModal">
            Modal toggled from parent v-if
          </legacy-modal-root>
        </article>

        <article class="case-card" data-migration-case="PLAIN_TEMPLATE_ELEMENT">
          <h3>Plain template tag</h3>
          <template>
            <span>Vue 2 treats this plain template as transparent content.</span>
          </template>
        </article>
      </div>
    </section>
  </main>
</template>

<script>
import eventBus from './eventBus'
import LegacyTextInput from './components/LegacyTextInput.vue'
import LegacySyncEditor from './components/LegacySyncEditor.vue'
import ModelOptionToggle from './components/ModelOptionToggle.vue'
import NativeProxyButton from './components/NativeProxyButton.vue'
import ReEmitButton from './components/ReEmitButton.vue'
import ForwardingInput from './components/ForwardingInput.vue'
import AttrsClassStyleBox from './components/AttrsClassStyleBox.vue'
import ArrayWatchPanel from './components/ArrayWatchPanel.vue'
import ChildrenProbe from './components/ChildrenProbe.vue'
import DataMergePanel from './components/DataMergePanel.vue'
import EventBusListener from './components/EventBusListener.vue'
import LegacyFunctional from './components/LegacyFunctional'
import FunctionalTemplate from './components/FunctionalTemplate.vue'
import RenderApiPanel from './components/RenderApiPanel'
import ScopedSlotReporter from './components/ScopedSlotReporter'
import LegacyModalRoot from './components/LegacyModalRoot.vue'
import TransitionGroupPanel from './components/TransitionGroupPanel.vue'
import VNodeHookChild from './components/VNodeHookChild.vue'
import PropsDefaultThis from './components/PropsDefaultThis.vue'
import DirectiveProbe from './components/DirectiveProbe.vue'

const InlineTemplateShell = {
  name: 'InlineTemplateShell',
  props: {
    parentMsg: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      childMessage: 'child-owned inline template state'
    }
  }
}

const AsyncFactoryCard = () => import('./components/AsyncLoadedCard.vue')
const AsyncOptionsCard = () => ({
  component: import('./components/AsyncOptionsCard.vue'),
  loading: {
    render(h) {
      return h('span', 'loading legacy async component')
    }
  },
  error: {
    render(h) {
      return h('span', 'failed legacy async component')
    }
  },
  delay: 80,
  timeout: 3000
})

export default {
  name: 'App',
  components: {
    LegacyTextInput,
    LegacySyncEditor,
    ModelOptionToggle,
    NativeProxyButton,
    ReEmitButton,
    ForwardingInput,
    AttrsClassStyleBox,
    ArrayWatchPanel,
    ChildrenProbe,
    DataMergePanel,
    EventBusListener,
    LegacyFunctional,
    FunctionalTemplate,
    RenderApiPanel,
    ScopedSlotReporter,
    LegacyModalRoot,
    TransitionGroupPanel,
    VNodeHookChild,
    PropsDefaultThis,
    DirectiveProbe,
    InlineTemplateShell
  },
  props: {
    sharedState: {
      type: Object,
      required: true
    }
  },
  filters: {
    shout(value) {
      return String(value).toUpperCase()
    }
  },
  data() {
    return {
      accountBalance: 1284.5,
      pageTitle: 'Legacy title',
      syncTitle: 'Synced title',
      toggleState: true,
      reuseLogin: true,
      bindOverrideId: 'object-id',
      eventLog: [],
      legacyRecord: {
        id: 7
      },
      showHookChild: true,
      showModal: true,
      showTransitionText: true,
      AsyncFactoryCard,
      AsyncOptionsCard,
      tasks: [
        { id: 1, label: 'visible task', visible: true },
        { id: 2, label: 'hidden task', visible: false },
        { id: 3, label: 'another visible task', visible: true }
      ],
      keyedEntries: [
        { id: 'a', name: 'alpha', value: 'child keys' },
        { id: 'b', name: 'beta', value: 'template key moves' }
      ],
      tableRows: [
        { id: 1, name: 'native is', status: 'Vue 2 component resolution' },
        { id: 2, name: 'vue prefix', status: 'needed for Vue 3 in-DOM workaround' }
      ]
    }
  },
  methods: {
    recordEvent(message) {
      this.eventLog = [message].concat(this.eventLog).slice(0, 4)
    },
    emitGlobalEvent() {
      eventBus.$emit('legacy-bus-message', `parent emitted ${Date.now()}`)
      eventBus.$emit('legacy-bus-once', 'parent first only')
    }
  }
}
</script>
