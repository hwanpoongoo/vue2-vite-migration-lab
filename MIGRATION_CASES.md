# Vue 2 -> Vue 3 Migration Case Inventory

기준 문서: Vue 공식 Migration Guide의 [Breaking Changes](https://v3-migration.vuejs.org/breaking-changes/) 및 각 하위 페이지. 이 프로젝트는 Vue 2.7.14 + Vite 4.4.5에서 실행되도록 만들었고, Vue 3.5.31로 올릴 때 탐지해야 할 패턴을 의도적으로 심어 두었다.

## 포함 상태 기준

- `runtime`: 앱 화면에서 실제 실행/렌더링되는 케이스
- `guarded`: 앱이 깨지지 않도록 조건부 실행하거나 별도 mount 영역에 둔 케이스
- `fixture`: 일반 화면 흐름에는 넣지 않았지만 코드 검색/정적 분석용으로 둔 케이스
- `not included`: 넣지 않은 케이스와 이유

## Case Table

| 영역 | 공식 항목 | 상태 | 위치 | 메모 |
| --- | --- | --- | --- | --- |
| Global API | [Global API Application Instance](https://v3-migration.vuejs.org/breaking-changes/global-api) | runtime | `src/main.js`, `src/plugins/legacyPlugin.js` | `Vue.config`, `Vue.use`, `Vue.mixin`, `Vue.component`, `Vue.directive`, `Vue.filter`, `Vue.prototype` 사용. |
| Global API | `Vue.config.productionTip` removed | runtime | `src/main.js` | Vue 2 전역 설정 제거 대상. |
| Global API | `Vue.config.ignoredElements` -> compiler `isCustomElement` | runtime | `src/main.js`, `src/App.vue` | `legacy-meter`, `x-*` 무시 설정과 커스텀 엘리먼트 렌더링. |
| Global API | `Vue.prototype` -> `app.config.globalProperties` | runtime | `src/main.js`, `src/components/PropsDefaultThis.vue` | `$themeName`, `$formatLabel`, `$legacyPluginPing`. |
| Global API | `Vue.extend` removed | guarded | `src/legacy-constructors.js` | 별도 mount 영역에 constructor 인스턴스를 생성. |
| Global API | `propsData` removed | guarded | `src/legacy-constructors.js` | `new ProfileCtor({ propsData })`로 포함. |
| Global API Treeshaking | [named exports로 이동](https://v3-migration.vuejs.org/breaking-changes/global-api-treeshaking) | runtime/guarded | `src/main.js`, `src/legacy-constructors.js` | `Vue.nextTick`, `Vue.observable`, `Vue.version`, `Vue.compile`, `Vue.set`, `Vue.delete`. |
| Template Directives | [v-model 변경](https://v3-migration.vuejs.org/breaking-changes/v-model) | runtime | `src/App.vue`, `src/components/LegacyTextInput.vue` | `value` prop + `input` event 기반 컴포넌트 `v-model`. |
| Template Directives | `v-bind.sync` removed | runtime | `src/App.vue`, `src/components/LegacySyncEditor.vue` | `:title.sync`와 `update:title`. |
| Template Directives | component `model` option removed | runtime | `src/components/ModelOptionToggle.vue` | `model: { prop, event }` 사용. |
| Template Directives | [key usage change](https://v3-migration.vuejs.org/breaking-changes/key-attribute) | runtime | `src/App.vue` | `v-if` 분기 동일 key, `<template v-for>` 자식 key 배치. |
| Template Directives | [v-if / v-for precedence](https://v3-migration.vuejs.org/breaking-changes/v-if-v-for) | runtime | `src/App.vue` | 같은 요소에 `v-for`와 `v-if`를 함께 사용. |
| Template Directives | [v-bind merge order](https://v3-migration.vuejs.org/breaking-changes/v-bind) | runtime | `src/App.vue` | `id="literal-id"`와 `v-bind="{ id }"`를 함께 사용. |
| Template Directives | [`v-on.native` removed](https://v3-migration.vuejs.org/breaking-changes/v-on-native-modifier-removed) | runtime | `src/App.vue`, `src/components/NativeProxyButton.vue` | 컴포넌트에 `@click.native`. |
| Components | [`emits` option](https://v3-migration.vuejs.org/breaking-changes/emits-option) | runtime | `src/components/ReEmitButton.vue` | `click`을 재방출하지만 `emits` 선언이 없는 Vue 2 패턴. |
| Components | [Functional Components](https://v3-migration.vuejs.org/breaking-changes/functional-components) | runtime | `src/components/LegacyFunctional.js`, `src/components/FunctionalTemplate.vue` | `{ functional: true }`와 `<template functional>`. |
| Components | [Async Components](https://v3-migration.vuejs.org/breaking-changes/async-components) | runtime | `src/App.vue`, `src/components/AsyncLoadedCard.vue`, `src/components/AsyncOptionsCard.vue` | promise factory와 Vue 2 object syntax `component`. |
| Render Function | [Render Function API](https://v3-migration.vuejs.org/breaking-changes/render-function-api) | runtime | `src/components/RenderApiPanel.js` | `render(h)`, nested VNode props(`domProps`, `on`), string component lookup. |
| Render Function | [Slots Unification](https://v3-migration.vuejs.org/breaking-changes/slots-unification) | runtime | `src/components/ScopedSlotReporter.js`, `src/App.vue` | `this.$scopedSlots`와 `slot-scope`. |
| Render Function | [`$listeners` removed](https://v3-migration.vuejs.org/breaking-changes/listeners-removed) | runtime | `src/components/ForwardingInput.vue` | `v-on="$listeners"` forwarding. |
| Render Function | [`$attrs` includes class/style](https://v3-migration.vuejs.org/breaking-changes/attrs-includes-class-style) | runtime | `src/components/AttrsClassStyleBox.vue`, `src/components/ForwardingInput.vue` | `inheritAttrs: false`와 class/style 전달 차이. |
| Custom Elements | [Custom Elements Interop](https://v3-migration.vuejs.org/breaking-changes/custom-elements-interop) | runtime | `src/main.js`, `src/App.vue` | `ignoredElements`, `<button is="...">`, `<tr is="...">`. |
| Removed APIs | [KeyCode modifiers](https://v3-migration.vuejs.org/breaking-changes/keycode-modifiers) | runtime | `src/main.js`, `src/App.vue` | `Vue.config.keyCodes`, `@keyup.13`, `@keyup.f1`. |
| Removed APIs | [Events API](https://v3-migration.vuejs.org/breaking-changes/events-api) | runtime | `src/eventBus.js`, `src/components/EventBusListener.vue`, `src/App.vue` | Vue instance event bus with `$on`, `$off`, `$once`, `$emit`. |
| Removed APIs | [Filters](https://v3-migration.vuejs.org/breaking-changes/filters) | runtime | `src/main.js`, `src/App.vue` | global filter와 local `filters` option. |
| Removed APIs | [inline-template](https://v3-migration.vuejs.org/breaking-changes/inline-template-attribute) | runtime | `src/App.vue` | `inline-template` attribute로 child scope 사용. |
| Removed APIs | [`$children`](https://v3-migration.vuejs.org/breaking-changes/children) | runtime | `src/components/ChildrenProbe.vue` | mounted에서 `this.$children` 접근. |
| Removed APIs | `$destroy` removed | guarded | `src/legacy-constructors.js` | 별도 버튼으로 `$destroy()` 호출 가능. |
| Removed APIs | `Vue.set/delete`, `$set/$delete` removed | runtime/guarded | `src/App.vue`, `src/legacy-constructors.js` | 인스턴스 메서드와 전역 함수 모두 포함. |
| Other | [Attribute coercion](https://v3-migration.vuejs.org/breaking-changes/attribute-coercion) | runtime | `src/App.vue` | `aria-selected=false`, `draggable=null`, `spellcheck=null`. |
| Other | [Custom Directives](https://v3-migration.vuejs.org/breaking-changes/custom-directives) | runtime | `src/main.js`, `src/components/DirectiveProbe.vue` | Vue 2 directive hooks와 `binding.expression`, `vnode.context`. |
| Other | [Data option](https://v3-migration.vuejs.org/breaking-changes/data-option) object declaration | runtime/fixture | `src/main.js`, `src/fixtures/not-mounted/root-data-object.js` | root instance object `data`; 별도 fixture도 제공. |
| Other | Data mixin merge shallow change | runtime | `src/mixins/userSettingsMixin.js`, `src/components/DataMergePanel.vue` | nested `user`, `preferences` deep merge 의존. |
| Other | [Mount API changes](https://v3-migration.vuejs.org/breaking-changes/mount-changes) | runtime | `index.html`, `src/main.js` | Vue 2 mount가 `#app` element를 교체하는 구조. |
| Other | [Props default function this](https://v3-migration.vuejs.org/breaking-changes/props-default-this) | runtime | `src/components/PropsDefaultThis.vue` | prop default factory에서 `this.$themeName` 접근. |
| Other | `beforeDestroy` / `destroyed` rename | runtime/guarded | `src/components/VNodeHookChild.vue`, `src/legacy-constructors.js` | Vue 3에서는 `beforeUnmount` / `unmounted`. |
| Other | [Transition class rename](https://v3-migration.vuejs.org/breaking-changes/transition) | runtime | `src/App.vue`, `src/styles.css` | `.fade-enter`, `.fade-leave`, `enter-class`, `leave-class`. |
| Other | [Transition as root](https://v3-migration.vuejs.org/breaking-changes/transition-as-root) | runtime | `src/components/LegacyModalRoot.vue`, `src/App.vue` | 컴포넌트 root가 `<transition>`. |
| Other | [TransitionGroup root element](https://v3-migration.vuejs.org/breaking-changes/transition-group) | runtime | `src/components/TransitionGroupPanel.vue`, `src/styles.css` | `tag` 없는 `<transition-group>`와 root class 의존. |
| Other | [VNode lifecycle events](https://v3-migration.vuejs.org/breaking-changes/vnode-lifecycle-events) | runtime | `src/App.vue`, `src/components/VNodeHookChild.vue` | `@hook:updated`, `@hook:destroyed`. |
| Other | [Watch on Arrays](https://v3-migration.vuejs.org/breaking-changes/watch) | runtime | `src/components/ArrayWatchPanel.vue` | array watcher에 `deep` 없이 mutation 의존. Vue 3.5+에서는 `deep: 1` 검토 대상. |
| Other | plain `<template>` tag behavior | runtime | `src/App.vue` | directive 없는 `<template>`를 투명 wrapper처럼 사용. |

## Not Included

공식 breaking changes 본문 리스트 기준으로 의도적으로 완전히 제외한 항목은 없다. 다만 아래 항목은 앱 UX와 충돌하거나 특정 빌드 조건에 의존하므로 `guarded` 또는 `fixture`로 넣었다.

| 항목 | 처리 | 이유 |
| --- | --- | --- |
| `Vue.compile` | guarded | Vite 앱에서는 보통 runtime-only를 쓰지만, 이 프로젝트는 full build alias를 둔 뒤 `typeof Vue.compile === 'function'`일 때만 실행한다. |
| `$destroy` | guarded | 앱 전체를 깨뜨리지 않도록 별도 mount 영역의 작은 인스턴스에만 연결했다. |
| root object `data` 단독 예제 | fixture | 메인 앱에서도 root object `data`를 쓰지만, 템플릿 문자열 방식의 전형적인 예시는 `src/fixtures/not-mounted/root-data-object.js`에 정적 분석용으로 분리했다. |
| Migration build flags | not included | 공식 문서의 호환 빌드 진단 플래그는 Vue 2 샘플 코드 패턴이 아니라 Vue 3 compat 실행 설정이므로 테스트 앱 코드에는 넣지 않았다. |

## Scanner Hints

대부분의 화면 요소에는 `data-migration-case` 속성을 달았다. 정적 분석 챗봇은 SFC/JS 검색으로 실제 Vue 2 API를 찾고, 런타임 검증 도구는 DOM의 `data-migration-case`를 수집하면 된다.
