<template>
    <div class="container">
       <div class="title">
        <div class="back-home" @click="handleBackHome">
            <el-icon><Back /></el-icon>
            <span>返回首页</span>
        </div>
        <div class="title-text">
            <h2>登录</h2>
            <p>输入信息</p>
        </div>
       </div>
        <div class="form-container">
            <el-form ref="ruleFormRef" :model="formData" :rules="rules" label-position="top" class="login-form">
                <el-form-item label="用户名" prop="username">
                    <el-input v-model="formData.username" placeholder="请输入用户名" prefix-icon="User" />
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input v-model="formData.password" type="password" placeholder="请输入密码" prefix-icon="Lock" show-password />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" class="login-btn" @click="handleLogin(ruleFormRef)">登录</el-button>
                </el-form-item>
                <div class="footer">
                    <p>还没有账户？<router-link to="/auth/register">去注册</router-link></p>
                </div>
            </el-form>
        </div>
    </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '@/api/admin'

const ruleFormRef = ref(null)
const formData = reactive({
    username: '',
    password: '',
})

const rules = {
    username: [
        { required: true, message: '请输入用户名', trigger: 'blur' }
    ],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur' }
    ]
}

const handleBackHome = () => {
    router.push('/')
}


const handleRegister = () => {
    router.push('/auth/register')
}

const router = useRouter()
// 登录
const handleLogin = async (formEl) => {
    if (!formEl) {
        return
    }
    await formEl.validate((valid,fields) => {
        if (valid) {
            login(formData).then(data => {
                // 判断token是否存在
                if (!data.token) {
                    return console.error('登录失败')
                } 
                // 存在token，将其存储到localStorage
                localStorage.setItem('token', data.token)
                // 存储用户信息 对象转成字符串
                localStorage.setItem('userInfo', JSON.stringify(data.userInfo))
                // 根据角色决定跳转的路径
                if (data.userInfo.userType === 2) {
                    router.push('/back/dashboard')
                } else {
                    router.push('/back/dashboard')
                }
                
            })
        }
    })
}
</script>
<style lang="scss" scoped>
.container {
    width: 100%;
    max-width: 400px;
    padding: 40px 30px;
    background-color: #fff;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);

    .title {
        margin-bottom: 30px;

        .back-home {
            display: flex;
            align-items: center;
            margin-bottom: 20px;
            cursor: pointer;
            color: #606266;

            span {
                margin-left: 8px;
                font-size: 14px;
            }

            &:hover {
                color: #409eff;
            }
        }

        .title-text {
            h2 {
                font-size: 24px;
                font-weight: 600;
                color: #303133;
                margin-bottom: 8px;
            }

            p {
                font-size: 14px;
                color: #909399;
            }
        }
    }

    .form-container {
        .login-form {
            .el-form-item {
                margin-bottom: 20px;

                .el-input {
                    height: 44px;
                }
            }

            .login-btn {
                width: 100%;
                height: 44px;
                font-size: 16px;
                font-weight: 500;
            }
        }

        .footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 20px;

            .el-checkbox__label {
                font-size: 14px;
                color: #606266;
            }

            .el-link {
                font-size: 14px;
            }
        }
    }
}

@media (max-width: 768px) {
    .container {
        padding: 30px 20px;
        max-width: 100%;
    }
}
</style>
