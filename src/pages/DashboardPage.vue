<template>
  <q-page class="q-pa-md">
    <div class="text-h4 font-bold">Dashboard</div>
    <div class="q-mb-lg">Welcome back! Here's your productivity overview.</div>
    <!-- Summary Cards -->
    <div class="row q-col-gutter-md q-mb-lg">
      <div class="col-xs-12 col-sm-6 col-md-3">
        <q-card class="card-summary">
          <q-card-section>
            <div class="text-h6">Total Tasks</div>
            <div class="text-h3 text-primary q-mt-sm ">{{ tasksStore.totalTasks }}</div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-xs-12 col-sm-6 col-md-3">
        <q-card class="card-summary">
          <q-card-section>
            <div class="text-h6">Tasks Completed</div>
            <div class="text-h3 text-positive q-mt-sm">{{ tasksStore.completedTasks }}</div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-xs-12 col-sm-6 col-md-3">
        <q-card class="card-summary">
          <q-card-section>
            <div class="text-h6">Total Notes</div>
            <div class="text-h3 text-info q-mt-sm">{{ notesStore.notes.value.length }}</div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-xs-12 col-sm-6 col-md-3">
        <q-card class="card-summary">
          <q-card-section>
            <div class="text-h6">Completion Rate</div>
            <div class="text-h3 text-accent q-mt-sm">{{ tasksStore.completionRate }}%</div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- Progress Chart -->
    <div class="row q-col-gutter-md">
      <div class="col-xs-12 col-md-6">
        <q-card>
          <q-card-section>
            <div class="text-h6 q-mb-md">Task Completion Progress</div>
            <q-linear-progress
              :value="tasksStore.completionRate.value / 100"
              color="positive"
              size="30px"
              class="q-my-md"
            />
            <div class="text-caption">
              {{ tasksStore.completedTasks.value }} of {{ tasksStore.totalTasks.value }} tasks
              completed
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-xs-12 col-md-6">
        <q-card>
          <q-card-section>
            <div class="text-h6 q-mb-md">Statistics</div>
            <div class="q-my-md">
              <div class="row items-center q-mb-md">
                <div class="col-6">Active Tasks:</div>
                <div class="col-6 text-weight-bold text-h6">
                  {{ tasksStore.getActiveTasks().length }}
                </div>
              </div>
              <div class="row items-center">
                <div class="col-6">Notes:</div>
                <div class="col-6 text-weight-bold text-h6">
                  {{ notesStore.notes.value.length }}
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useTasksStore } from '../composables/useTasksStore';
import { useNotesStore } from '../composables/useNotesStore';

const tasksStore = useTasksStore();
const notesStore = useNotesStore();

onMounted(() => {
  tasksStore.loadTasks();
  notesStore.loadNotes();
});
</script>

<style scoped>
.card-summary {
  transition: all 0.3s ease;
}

.card-summary:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}
</style>
