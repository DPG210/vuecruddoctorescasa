import { createRouter,createWebHistory } from "vue-router";
import HomeDoctores from './components/HomeDoctores.vue'
import CreateDoctor from './components/CreateDoctor.vue'
import UpdateDoctor from './components/UpdateDoctor.vue'

const myRoutes=[
    {path:"/", component:HomeDoctores},
    {path:"/create", component:CreateDoctor},
    {path:"/update/:id", component:UpdateDoctor}
]

const routes=createRouter({
    history:createWebHistory(),
    routes:myRoutes
});

export default routes;