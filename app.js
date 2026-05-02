const { createApp } = Vue;

createApp({
  data() {
    return {
      tasks: [],
      newTask: ''
    };
  },

  methods: {
    async fetchTasks() {
      const res = await fetch('http://localhost:3000/tasks');
      this.tasks = await res.json();
    },

    async addTask() {
      if (!this.newTask) return;

      await fetch('http://localhost:3000/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: this.newTask })
      });

      this.newTask = '';
      this.fetchTasks();
    },

    async deleteTask(id) {
      await fetch(`http://localhost:3000/tasks/${id}`, {
        method: 'DELETE'
      });

      this.fetchTasks();
    },

    async toggleTask(id) {
      await fetch(`http://localhost:3000/tasks/${id}`, {
        method: 'PUT'
      });

      this.fetchTasks();
    }
  },

  mounted() {
    this.fetchTasks();
  }
}).mount('#app');