<template>
    <div class="auth-layout">
        <div class="left-section">
            <div class="content">
                <h2 class="title">情感分析系统</h2>
                <p class="text">基于情感分析的智能咨询系统,帮助用户分析情感,提供咨询服务.</p>
                <div class="logo">
                    <el-image style="width: 90px; height: 90px;" :src="logoUrl" alt="logo" fit="contain" />
                </div>
            </div>
        </div>
        <div class="right-section">
            <router-view></router-view>
        </div>
    </div>
</template>
<script setup>
const logoUrl = new URL('@/assets/logo.png', import.meta.url).href
</script>
<style lang="scss" scoped>
.auth-layout {
    display: flex;
    min-height: 100vh;
    width: 100%;

    .left-section {
        flex: 1;
        background: linear-gradient(135deg, #77767c 0%, #8f49d5 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 40px;
        color: #fff;

        .content {
            max-width: 400px;
            text-align: center;

            .title {
                font-size: 36px;
                font-weight: 600;
                margin-bottom: 20px;
                color: #fff;
            }

            .text {
                font-size: 16px;
                line-height: 1.6;
                margin-bottom: 40px;
                opacity: 0.9;
            }

            .logo {
                margin-top: 60px;
            }
        }
    }

    .right-section {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: #f5f7fa;
        padding: 40px;
    }
}

@media (max-width: 768px) {
    .auth-layout {
        flex-direction: column;

        .left-section {
            padding: 30px 20px;
            min-height: 300px;

            .content {
                .title {
                    font-size: 28px;
                }

                .text {
                    font-size: 14px;
                }

                .logo {
                    margin-top: 30px;
                }
            }
        }

        .right-section {
            padding: 30px 20px;
        }
    }
}
</style>
