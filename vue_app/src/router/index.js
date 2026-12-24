import DefaultLayout from "@/layouts/DefaultLayout.vue";
import { createWebHistory, createRouter } from "vue-router";

const DEFAULT_TITLE = "CeX (WeBuy) — Buy & Sell Games, Phones, Computing & Tech";

const routes = [
  {
    path: "/",
    component: DefaultLayout,
    children: [
      {
        path: "",
        name: "home",
        component: () => import("@/pages/Home.vue"),
        meta: {
          title: "CeX (WeBuy) — Buy & Sell Games, Phones, Computing & Tech",
        },
      },
      {
        path: "supercat",
        name: "supercat",
        component: () => import("@/pages/Supercat.vue"),
        meta: {
          title: "Browse Categories | CeX (WeBuy)",
        },
      },
      {
        path: "search",
        name: "search",
        component: () => import("@/pages/Search.vue"),
        meta: {
          title: "Search Products | CeX (WeBuy)",
        },
      },
      {
        path: "product/:id",
        name: "product-details",
        component: () => import("@/pages/ProductDetails.vue"),
        meta: {
          title: "Product Details | CeX (WeBuy)",
        },
      },
      {
        path: "user/account",
        name: "account",
        component: () => import("@/pages/Account.vue"),
        meta: {
          title: "My Account | CeX (WeBuy)",
        },
      },
      {
        path: "/:pathMatch(.*)*",
        component: import('@/pages/Error.vue')
      }
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    component: import('@/pages/Error.vue')
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

router.afterEach((to) => {
  if (to.name === "supercat" && to.query.superCatName) {
    document.title = `${to.query.superCatName} — Buy & Sell | CeX (WeBuy)`;
    return;
  }

  if (to.name === "search" && to.query.stext) {
    document.title = `Search: "${to.query.stext}" | CeX (WeBuy)`;
    return;
  }

  document.title = to.meta?.title || DEFAULT_TITLE;
});

export default router;