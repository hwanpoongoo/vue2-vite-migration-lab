export default {
  name: 'LegacyFunctional',
  functional: true,
  props: {
    level: {
      type: Number,
      default: 3
    }
  },
  render(h, { props, data, children }) {
    return h(
      `h${props.level}`,
      {
        ...data,
        class: ['functional-render', data.class],
        attrs: {
          ...(data.attrs || {}),
          'data-migration-case': 'FUNCTIONAL_TRUE_RENDER_CONTEXT'
        }
      },
      children
    )
  }
}
