import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

const store = new Vuex.Store({
  state: {
    name: "jack",
  },
  mutations: {
    increment(state, data) {
      state.jack = data;
    },
  },
});

export default store;
