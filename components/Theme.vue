<template>
  <div class="users__theme-switch">
    <label class="users__theme-switch-label">
      <input
        type="checkbox"
        v-model="isDark"
        @change="toggleTheme"
        class="users__theme-switch-input"
      />
      <div class="users__theme-switch-thumb">
        <v-icon small class="users__theme-switch-icon">
          {{ isDark ? "mdi-weather-night" : "mdi-white-balance-sunny" }}
        </v-icon>
      </div>
    </label>
  </div>
</template>

<script>
export default {
  name: "UsersThemeSwitch",
  computed: {
    isDark: {
      get() {
        return this.$store.getters["isDark"];
      },
      set(val) {
        this.$store.commit("setTheme", val);
      },
    },
  },
  methods: {
    toggleTheme() {
      this.$vuetify.theme.dark = this.isDark;
      localStorage.setItem("theme-dark", this.isDark);
    },
  },
  mounted() {
    const saved = localStorage.getItem("theme-dark");
    if (saved !== null) {
      const val = saved === "true";
      this.isDark = val;
      this.$vuetify.theme.dark = val;
    }
  },
};
</script>

<style lang="scss" scoped></style>
