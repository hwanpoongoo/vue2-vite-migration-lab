<template>
  <section class="mini-panel" data-migration-case="WATCH_ARRAY_MUTATION">
    <header>
      <strong>Array watch</strong>
      <span>{{ watchCount }} callbacks</span>
    </header>
    <div class="button-row">
      <button class="pill-button" type="button" @click="pushBook">push()</button>
      <button class="pill-button" type="button" @click="replaceBooks">replace</button>
    </div>
    <ol>
      <li v-for="book in bookList" :key="book.id">{{ book.title }}</li>
    </ol>
  </section>
</template>

<script>
export default {
  name: 'ArrayWatchPanel',
  data() {
    return {
      nextId: 3,
      watchCount: 0,
      bookList: [
        { id: 1, title: 'Vue 2 Guide' },
        { id: 2, title: 'Migration Notes' }
      ]
    }
  },
  watch: {
    bookList() {
      this.watchCount += 1
    }
  },
  methods: {
    pushBook() {
      this.bookList.push({
        id: this.nextId,
        title: `Mutated item ${this.nextId}`
      })
      this.nextId += 1
    },
    replaceBooks() {
      this.bookList = this.bookList.concat({
        id: this.nextId,
        title: `Replacement item ${this.nextId}`
      })
      this.nextId += 1
    }
  }
}
</script>
