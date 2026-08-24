<template>
  <div class="d-flex flex-column">
    <table class="table">
      <thead class="z-index-1">
        <tr v-if="columns && columns.length > 0 && (columns[0].label!=null && columns[0].label!='')">
          
          <th
            v-for="(column, index) in columns"
            :key="index"
            :class="column.columnClass"
          >
            <div class="d-flex">
              <slot name="column-cell" :value="column.label"></slot>
            </div>
          </th>
        </tr>
        <tr v-else>
          <th>
            <div class="d-flex w-100 flex-row justify-content-center">
              <span> Nessun elemento trovato</span>
            </div>
          </th>
        </tr>
      </thead>
      <tbody v-if="rows && rows.length > 0">
        <tr
          class="pointer"
          @click="emit('click', row)"
          v-for="(row, index) in rows"
          :key="index"
        >
          <td
            :class="column.columnClass"
            v-for="(column, index) in columns"
            :key="index"
            :data-label="column.label"
          >
            <div class="responsive">
              <slot
                :name="`rowCell(${column.key})`"
                :value="getProperty(row, column.property)"
                :item="row"
              ></slot>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    <template v-if="rows?.length === 0">
      <div class="table-no-row d-flex flex-column flex-wrap justify-content-center">
        <span class="mx-auto  fw-700 fs-18">Nessun elemento trovato</span>
      </div>
    </template>
  </div>
</template>

<script setup>
const props = defineProps(["columns", "rows"]);
const emit = defineEmits(["click"]);
function getProperty(obj, property) {
  const properties = property.split(".");
  properties.forEach((p) => {
    obj = obj[p];
  });
  return obj;
}
</script>

<style scoped lang="scss">
@import "bootstrap/scss/functions";
@import "bootstrap/scss/variables";
@import "bootstrap/scss/mixins";

table {
  border-collapse: separate;
  border-spacing: 0;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.05);
  margin-bottom: 0rem!important;
}

thead {
  background: white;
  position: relative;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08); // ombra sotto intestazione

  th {
    padding: 20px 13px;
    background: white;
    text-align: center;
  }

  th:first-child {
    text-align: left;
    border-top-left-radius: 12px;
  }

  th:last-child {
    border-top-right-radius: 12px;
  }
}

tbody {
  tr {
    td {
      vertical-align: middle;
      background-color: transparent !important;
      padding: 20px 13px;
      text-align: center;
    }

    td:first-child {
      text-align: left;
    }

    &:last-child {
      td:first-child {
        border-bottom-left-radius: 12px; // angolo inferiore sinistro
      }

      td:last-child {
        border-bottom-right-radius: 12px; // angolo inferiore destro
      }
    }
  }

  tr:nth-child(even),
  tr:nth-child(odd) {
    background: white;
  }
}

.highlight {
  background: #f0c8c8 !important;
}

.table-no-row{
  background-color: var(--bs-neutral-light);
  width: 100%;
  min-height: 50px;
  border: 1px solid var(--bs-neutral-light);
}

.table-no-row span{
  padding-left: 1rem;
}


</style>
