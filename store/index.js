export const state = () => ({
  dark: false,
  userSetCard: true,
})

export const mutations = {
  setTheme(state, value) {
    state.dark = value
  },
  toggleTheme(state) {
    state.dark = !state.dark
  },
  setUsersView(state, value) {
    state.userSetCard = value
  },
  toggleUsersView(state) {
    state.userSetCard = !state.userSetCard
  },
}

export const getters = {
  isDark: (state) => state.dark,
  userSetCard: (state) => state.userSetCard,
}

export const actions = {}