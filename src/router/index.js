import { createRouter, createWebHistory } from 'vue-router'
import BackEndLayout from '@/components/BackEndLayout.vue'
import AuthLayout from '@/components/AuthLayout.vue'

// 路由配置
const backendRoutes = [
    {
        path: '/back',
        redirect: '/back/dashboard',
        component: BackEndLayout,
        children: [
            {
                path: 'dashboard',
                component: () => import('@/views/Dashboard.vue'),
                meta: {
                    title: '数据分析',
                    icon: 'PieChart',
                }
            },
            {
                path: 'knowledge',
                component: () => import('@/views/knowledge.vue'),
                meta: {
                    title: '知识文章',
                    icon: 'ChatLineSquare',
                }
            },
            {
                path: 'consultation',
                component: () => import('@/views/consultation.vue'),
                meta: {
                    title: '咨询记录',
                    icon: 'Message',
                }
            },
            {
                path: 'emotional',
                component: () => import('@/views/emotional.vue'),
                meta: {
                    title: '情感日志',
                    icon: 'User',
                }
            },
        ]
    },
    {
        path: '/auth',
        component: AuthLayout,
        children: [
            {
                path: 'login',
                component: () => import('@/views/login.vue'),
                meta: {
                    title: '登录',
                }
            },
            {
                path: 'register',
                component: () => import('@/views/register.vue'),
                meta: {
                    title: '注册',
                }
            },
        ]
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes: backendRoutes,
})

// 路由守卫
router.beforeEach((to, from, next) => {
   const token = localStorage.getItem('token')
// 如果有token
   if (token) {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'))
    const userType = userInfo.userType
       if (userType == 2) {
        if (to.path.startsWith('/back')) {
            next()
        } else {
            next({ path: '/back/dashboard' })
        } 
        if(userType != 2) {

        }
       }
   } else {
    if (to.path.startsWith('/back')) {
        // 如果是后台路由，重定向到登录页
        next('/auth/login')
    } else {
        next()
    }
   }
})

export default router
