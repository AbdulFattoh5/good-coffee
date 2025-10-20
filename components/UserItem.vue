<template>
  <v-card class="users__card">
    <v-card-title>{{ user?.name }}</v-card-title>
    <v-card-subtitle>{{ user?.phone }}</v-card-subtitle>
    <v-card-text>
      <div class="users__card-list">
        <span
          >Город: <b>{{ user?.city?.title }}</b></span
        >
        <span
          >Баланс: <b>{{ user?.balance }} ₽</b></span
        >
        <span
          >Накоплено: <b>{{ user?.saveTotal }} ₽</b></span
        >
        <span
          >Потрачено: <b>{{ user?.spendTotal }} ₽</b></span
        >
        <span
          >Дата последнего посещения:
          <b>{{ new Date(user?.lastVisit).toLocaleDateString() }}</b></span
        >
      </div>
    </v-card-text>
    <v-card-actions>
      <v-btn color="#FFD166" text :to="`/users/${user.id}`">Подробнее</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script>
export default {
  props: { user: { type: Object, required: true } },
};
</script>
