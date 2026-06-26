<template>
  <section class="mini-panel" data-migration-case="INSTANCE_EVENT_EMITTER">
    <header>
      <strong>Event bus</strong>
      <span>{{ messages.length }} messages</span>
    </header>
    <button class="pill-button" type="button" @click="sendLocal">emit bus event</button>
    <ul>
      <li v-for="message in messages" :key="message">{{ message }}</li>
    </ul>
  </section>
</template>

<script>
import eventBus from '../eventBus'

export default {
  name: 'EventBusListener',
  data() {
    return {
      messages: []
    }
  },
  mounted() {
    eventBus.$on('legacy-bus-message', this.receive)
    eventBus.$once('legacy-bus-once', this.receiveOnce)
  },
  beforeDestroy() {
    eventBus.$off('legacy-bus-message', this.receive)
  },
  methods: {
    receive(message) {
      this.messages.push(message)
    },
    receiveOnce(message) {
      this.messages.push(`once:${message}`)
    },
    sendLocal() {
      eventBus.$emit('legacy-bus-message', `bus ${this.messages.length + 1}`)
      eventBus.$emit('legacy-bus-once', 'first only')
    }
  }
}
</script>
