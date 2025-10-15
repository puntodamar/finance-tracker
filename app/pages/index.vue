<template>
  <section class="flex items-center justify-between mb-10">
    <h1 class="text-4xl font-extrabold text-text">Title</h1>
    <div>
      <USelectMenu :items="transactionViewOptions" v-model="viewSelected" />
    </div>
  </section>

  <section class="grid grid-cols-1 sm:grid-cols-2 sm:gap-16 lg:grid-cols-4 mb-10">
    <trend title="Income" :amount="Number(40000)" :last-amount="Number(3000)" />
    <trend title="Expense" :amount="Number(4000)" :last-amount="Number(50000)"/>
    <trend title="Investments" :amount="Number(4000)" :last-amount="Number(3000)"/>
    <trend title="Saving" :amount="Number(4000)" :last-amount="Number(3000)" :loading="true" />
  </section>

  <section>
    <transaction v-for="transaction in transactions" :key="transaction.id" :transaction="transaction" />
  </section>
</template>

<script setup>
import {transactionViewOptions} from "~/constants.js";
import Trend from "~/components/trend.vue";

const viewSelected = ref(transactionViewOptions[0]);
const supabase = useSupabaseClient()
const { data: transactions, error } = await useAsyncData(
    'transactions',
    async () => {
      const { data } = await supabase.from('transactions').select('*').throwOnError()
      return data || []
    },
    {
    }
)
</script>