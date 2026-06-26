import Vue from 'vue'

export function createRootWithObjectData(el) {
  return new Vue({
    el,
    data: {
      apiKey: 'object data is still accepted on a Vue 2 root instance'
    },
    template: '<p>{{ apiKey }}</p>'
  })
}
