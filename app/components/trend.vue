<template>
  <div>
    <h2 class="font-bold" :class="[colorClass]">{{props.title}}</h2>
    <div class="text-2xl font-extrabold text-black dark:text-white  mb-2">
      <USkeleton class="h-8 w-full" v-if="props.loading"/>
      <div v-else>{{useCurrencyFormatter(props.amount).currency}}</div>
    </div>

    <div>
      <USkeleton class="h-6 w-full" v-if="props.loading"/>

      <div v-else class="flex space-x-1 items-center text-xs">
        <Icon :name="icon" class="w-5 h-5" :class="[colorClass]"/>
        <div class="text-gray-500 dark:text-gray-400">
          {{ percentageTrend }} vs last period
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {useCurrencyFormatter} from "~/composables/useCurrencyFormatter.js";

const props = defineProps({
  title: {type: String, required: true},
  amount: {type: Number, required: true},
  lastAmount: {type: Number, required: true},
  loading: {type: Boolean, default: false},
})


const colorClass =  computed(() => props.loading ? 'text-text' : trendingUp.value ? 'text-success' : 'text-danger')
const trendingUp = computed(() => props.amount >= props.lastAmount)
const icon = computed(() => trendingUp.value ? 'heroicons:arrow-trending-up' : 'heroicons:arrow-trending-down')
const percentageTrend = computed(() => {
  if(props.amount === 0 || props.lastAmount === 0) {
    return '~%'
  }

  const bigger = Math.max(props.amount,  props.lastAmount)
  const lower = Math.min(props.amount, props.lastAmount)
  const ratio = Math.ceil(((bigger - lower) / lower) % 100)

  return `${trendingUp.value ? '+' : '-'}${ratio}%`
})
</script>