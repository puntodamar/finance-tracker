<template>
  <div class="grid grid-cols-2 border-b py-4 border-gray-200 text-gray-900 dark:border-gray-800 dark:text-gray-100">
    <div class="flex items-center justify-between">
      <div class="flex flex-row items-center space-x-1">

        <Icon v-if="props.transaction.category ===  'income'" name="heroicons:arrow-up-right" class="text-success"/>
        <Icon v-else name="heroicons:arrow-down-right" class="text-danger"/>
        <div>Salary</div>
      </div>
      <div><UBadge color="gray">{{props.transaction.category}}</UBadge></div>
    </div>
    <div class="flex items-center justify-end space-x-2">
      <div>{{currency}}</div>
      <div>
        <UDropdownMenu :items="items" :popper="{placement: 'bottom-start'}">
          <UButton  color="gray" variant="ghost" trailing-icon="heroicons:ellipsis-horizontal"/>
        </UDropdownMenu>
      </div>
    </div>
  </div>
</template>

<script setup>
  import {useCurrencyFormatter} from "~/composables/useCurrencyFormatter.js";
  const props = defineProps({
    transaction: {type: Object, required: true},
  })
  console.log(props.transaction)

  const {currency} = useCurrencyFormatter(props.transaction.amount)
  const items = [
    {
      label: 'Edit',
      icon: 'heroicons:pencil-square'
    },
    {
      label: 'Delete',
      icon: 'heroicons:trash',
      click: () => console.log('delete')
    }
  ]
</script>