<template>
  <v-app :dark="isDark">
    <v-navigation-drawer
      v-model="drawer"
      app
      :mini-variant="miniVariant"
    >
      <v-list-item class="ps-2" >
        <v-list-item-avatar class="mr-0 cursor-pointer" @click="miniVariant = false">
          <v-icon large>mdi-account-circle</v-icon>
        </v-list-item-avatar>
        <v-list-item-content>
          <v-list-item-title class="font-weight-bold text-center">
            Михаил Макеев
          </v-list-item-title>
        </v-list-item-content>

        <v-btn
          icon
          small
          @click.stop="miniVariant = !miniVariant"
        >
          <v-icon>mdi-chevron-{{ miniVariant ? 'right' : 'left' }}</v-icon>
        </v-btn>
      </v-list-item>

      <v-divider class="my-2" />

      <v-list>
        <v-list-item
          v-for="(item, i) in items"
          :key="i"
          :to="item.to"
          router
          exact
        >
          <v-list-item-action>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title v-text="item.title" />
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app dense>
      <v-toolbar-title class="font-weight-bold ml-2">
        CRM
      </v-toolbar-title>

      <v-spacer />

      <Theme />
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <Nuxt />
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import Theme from '../components/Theme.vue';
export default {
  name: 'DefaultLayout',
  components:{Theme},
  data() {
    return {
      drawer: true,
      miniVariant: false,
      isDark: true,
      items: [
        { icon: 'mdi-account-group', title: 'Пользователи', to: '/users' },
      ],
    }
  },
  methods: {
    toggleTheme() {
      this.isDark = !this.isDark
    },
  },
}
</script>
