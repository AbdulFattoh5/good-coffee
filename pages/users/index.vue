<template>
  <v-app>
    <div class="users">
      <v-card class="users__filter pa-4 d-flex align-center flex-wrap" outlined>
        <v-text-field
          v-model="nameInput"
          label="Поиск по имени"
          dense
          outlined
          hide-details
          class="mr-4"
          @keyup.enter="applyFilters"
        />
        <v-text-field
          v-model="phoneInput"
          label="Поиск по телефону"
          dense
          outlined
          hide-details
          class="mr-4"
          @keyup.enter="applyFilters"
        />
        <v-select
          v-model="cityInput"
          :items="cityOptions"
          label="Фильтр по городам"
          multiple
          outlined
          dense
          hide-details
          class="mr-4"
        />
        <v-btn color="success" class="mr-2" @click="applyFilters">
          Поиск
        </v-btn>
        <v-btn color="warning" @click="resetFilters"> Сброс </v-btn>
        <v-btn icon color="#FFD166" @click="toggleListView"
          ><v-icon>{{ userSetCard ? "mdi-table" : "mdi-card" }}</v-icon></v-btn
        >
      </v-card>
      <template v-if="userSetCard">
        <template v-if="loading">
          <div class="d-flex flex-wrap">
            <v-card
              v-for="i in 9"
              :key="i"
              class="pa-4 mr-2 mb-2"
              elevation="3"
              width="400"
            >
              <v-skeleton-loader type="heading" width="50%" class="mb-3" />
              <v-skeleton-loader type="text" width="70%" class="mb-2" />
              <v-skeleton-loader type="text" width="40%" class="mb-2" />
              <v-skeleton-loader type="text" width="60%" class="mb-2" />
              <v-skeleton-loader type="text" width="30%" class="mb-2" />
              <v-skeleton-loader type="text" width="50%" />
            </v-card>
          </div>
        </template>

        <template v-else>
          <div class="users__list mt-6">
            <UserItem
              v-for="user in paginatedUsers"
              :key="user.id"
              :user="user"
            />
          </div>
        </template>
      </template>
      <template v-else>
        <v-skeleton-loader v-if="loading" type="table" class="mt-6" />
        <template v-else>
          <div class="users__table mt-6">
            <v-data-table
              :headers="headers"
              :items="paginatedUsers"
              :items-per-page="perPage"
              class="elevation-3"
              hide-default-footer
            >
              <template v-slot:item.name="{ item }">
                <strong>{{ item.name }}</strong>
              </template>
              <template v-slot:item.city="{ item }">
                <span>{{ item.city?.title || "-" }}</span>
              </template>
              <template v-slot:item.balance="{ item }">
                <span>{{ item.balance ? item.balance + " ₽" : "-" }}</span>
              </template>
              <template v-slot:item.actions="{ item }">
                <v-btn icon :to="`/users/${item.id}`"
                  ><v-icon color="#FFD166">mdi-account-circle</v-icon></v-btn
                >
              </template>
            </v-data-table>
          </div>
        </template>
      </template>
      <div class="pagination mt-6 d-flex justify-center">
        <v-pagination
          v-model="page"
          :length="pageCount"
          :total-visible="7"
          color="#FFD166"
        />
      </div>
    </div>
  </v-app>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      users: [],
      loading: true,
      page: 1,
      perPage: 50,
      name: "",
      phone: "",
      selectedCities: [],
      nameInput: "",
      phoneInput: "",
      cityInput: [],
      headers: [
        { text: "Имя", value: "name", align: "start" },
        { text: "Телефон", value: "phone" },
        { text: "Город", value: "city" },
        { text: "Баланс", value: "balance" },
        { text: "", value: "actions" },
      ],
    };
  },

  async fetch() {
    try {
      const total = 8000;
      let offset = 0;
      const all = [];

      while (offset < total) {
        const limit = offset === 0 ? 100 : 500;
        const chunk = await this.$api.users.list({ offset, limit });
        all.push(...chunk);
        offset += limit;
      }

      this.users = all;
    } catch (err) {
      console.error("failed:", err);
    } finally {
      this.loading = false;
    }
  },

  computed: {
    ...mapGetters({
      userSetCard: "userSetCard",
    }),
    cityOptions() {
      return [...new Set(this.users.map((u) => u.city?.title).filter(Boolean))];
    },

    filteredUsers() {
      const nameQuery = this.name.trim().toLowerCase();
      const phoneQuery = this.phone.trim();
      const cities = this.selectedCities;

      return this.users.filter((u) => {
        const nameMatch =
          !nameQuery || u.name?.toLowerCase().includes(nameQuery);
        const phoneMatch = !phoneQuery || u.phone?.includes(phoneQuery);
        const cityMatch = !cities.length || cities.includes(u.city?.title);
        return nameMatch && phoneMatch && cityMatch;
      });
    },

    paginatedUsers() {
      const start = (this.page - 1) * this.perPage;
      return this.filteredUsers.slice(start, start + this.perPage);
    },

    pageCount() {
      return Math.ceil(this.filteredUsers.length / this.perPage) || 1;
    },
  },

  methods: {
    applyFilters() {
      this.name = this.nameInput;
      this.phone = this.phoneInput;
      this.selectedCities = this.cityInput;
      this.page = 1;
    },

    resetFilters() {
      this.nameInput = "";
      this.phoneInput = "";
      this.cityInput = [];
      this.name = "";
      this.phone = "";
      this.selectedCities = [];
      this.page = 1;
    },
    toggleListView() {
      this.$store.commit("toggleUsersView");
      localStorage.setItem("userSetCard", this.userSetCard ? "true" : "false");
    },
  },

  watch: {
    filteredUsers() {
      if (this.page > this.pageCount) this.page = 1;
    },
    page() {
      this.$nextTick(() => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      });
    },
  },
  mounted() {
    const saved = localStorage.getItem("userSetCard");
    if (saved !== null) {
      this.$store.commit("setUsersView", saved === "true");
    } else {
      this.$store.commit("setUsersView", true);
    }
  },
};
</script>
