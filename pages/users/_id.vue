<template>
  <v-container class="users-details py-6" fluid>
    <v-btn text color="#FFD166" class="mb-4" to="/users">
      <v-icon left>mdi-arrow-left</v-icon>
      Назад к списку
    </v-btn>

    <v-card class="users-details__card mx-auto pa-5" outlined>
      <v-row>
        <v-col cols="12" md="3" class="text-center">
          <v-avatar size="100" class="mb-1">
            <v-icon color="#FFD166" size="70">mdi-account-circle</v-icon>
          </v-avatar>
          <h2 class="users-details__name mb-1">{{ user.name }}</h2>
          <p class="users-details__city caption mb-0">{{ user.city?.title }}</p>
        </v-col>

        <v-col cols="12" md="9">
          <v-simple-table dense>
            <tbody>
              <tr>
                <td>Телефон:</td>
                <td><b>{{ user.phone }}</b></td>
              </tr>
              <tr>
                <td>Баланс:</td>
                <td><b>{{ user.balance }} ₽</b></td>
              </tr>
              <tr>
                <td>Накоплено:</td>
                <td><b>{{ user.saveTotal }} ₽</b></td>
              </tr>
              <tr>
                <td>Потрачено:</td>
                <td><b>{{ user.spendTotal }} ₽</b></td>
              </tr>
              <tr>
                <td>Кэшбэк:</td>
                <td><b>{{ user.cashbackPercent }}%</b></td>
              </tr>
              <tr>
                <td>Дата последнего посещения:</td>
                <td><b>{{ formatted(user.lastVisit) }}</b></td>
              </tr>
              <tr>
                <td>Создан:</td>
                <td><b>{{ formatted(user.createdAt) }}</b></td>
              </tr>
            </tbody>
          </v-simple-table>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script>
export default {
  async asyncData({ params, app }) {
    const list = await app.$api.users.list({ offset: 0, limit: 1 })
    const user = list[0]
    user.id = params.id
    return { user }
  },

  methods: {
    formatted(ts) {
      return new Date(ts).toLocaleDateString()
    },
  },
}
</script>

<style lang="scss" scoped>
</style>
