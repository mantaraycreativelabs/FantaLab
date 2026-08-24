<template>
  <div class="pagination">
    <button
      v-if="showFirstPage"
      :key="'first'"
      @click="goToPage(1)"
      class="pagination__btn rounded-circle fw-500"
    >
      1
    </button>

    <span class="d-flex align-self-center" v-if="showFirstEllipsis">...</span>

    <button
      v-for="page in visiblePages"
      :key="page"
      :class="{ active: page === currentPage }"
      @click="goToPage(page)"
      class="pagination__btn rounded-circle fw-500"
    >
      {{ page }}
    </button>

    <span class="d-flex align-self-center" v-if="showLastEllipsis">...</span>

    <button
      v-if="showLastPage"
      :key="'last'"
      @click="goToPage(totalPages)"
      class="pagination__btn rounded-circle fw-500"
    >
      {{ totalPages }}
    </button>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";

const props = defineProps({
  onPageChange: {
    type: Function,
    required: true,
  },
  offsetPagination: {
    type: Object || null,
    required: true,
  },
});


const currentPage = ref(
  props.offsetPagination?.offset
    ? props.offsetPagination.offset + 1
    : 1
);

/*const totalPages = computed(() => {
  const total = props.offsetPagination?.total || 0;
  if (total === 0) return 0;
  return total <= 15
    ? 1
    : Math.ceil(total / 15);
});*/
const totalPages = ref(props.offsetPagination?.total);

const visiblePages = computed(() => {
  const maxVisible = 5;
  const left = Math.max(currentPage.value - 2, 1);
  const right = Math.min(currentPage.value + 2, totalPages.value);

  const pages = [];
  for (let i = left; i <= right; i++) {
    pages.push(i);
  }
  return pages;
});

// Mostrare l'ellissi per la prima e ultima parte
const showFirstEllipsis = computed(() => visiblePages.value[0] > 2);
const showLastEllipsis = computed(
  () => visiblePages.value[visiblePages.value.length - 1] < totalPages.value - 1
);

const showFirstPage = computed(() => visiblePages.value[0] > 1);
const showLastPage = computed(
  () => visiblePages.value[visiblePages.value.length - 1] < totalPages.value
);

const pageNumbers = computed(() => {
  const pages = [];
  for (let i = 1; i <= totalPages.value; i++) {
    pages.push(i);
  }
  return pages;
});

const goToPage = (page) => {
  if (page < 1 || page > totalPages.value) return;

  if (page === 1) {
    props.onPageChange(0);
  }

  if (page > 1) {
    props.onPageChange((page - 1));
    
  }
  currentPage.value = page;
};
</script>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.pagination__btn {
  width: 44px;
  height: 44px;
  background-color: transparent;
  border: none;
  cursor: pointer;
}

.pagination__btn.active {
  background-color: var(--bs-primary);
  color: white;
}

.pagination__btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>
