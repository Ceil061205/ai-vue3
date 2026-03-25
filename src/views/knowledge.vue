<template>
    <div>
        <PageHead title="知识文字">
            <template #buttons>
                <el-button type="primary" @click="handleEdit({})">新增</el-button>
            </template>
        </PageHead>
        <TableSearch :formItem="form" @search="handleSearch"></TableSearch>
        <el-table :data="tableData" style="width: 100%; margin-top: 25px;">
            <el-table-column label="文章标题" fixed="left">
                <template #default="scope">
                    <div style="display: flex; align-items: center;">
                        <el-icon><timer /></el-icon>
                        <span>{{ scope.row.title }}</span> 
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="分类" width="150">
                <template #default="scope">
                    <div style="display: flex; align-items: center;">
                        <el-icon><timer /></el-icon>
                        <span>{{ categoryMap[scope.row.categoryId] }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="authorName" label="作者" width="150" />
            <el-table-column prop="readCount" label="阅读量" width="150" />
            <el-table-column prop="updatedAt" label="发布时间" width="200" />
            <el-table-column label="操作" width="240">
                <template #default="scope" fixed="right">
                    <el-button @click="handleEdit(scope.row)" type="primary" text>编辑</el-button>
                    <el-button @click="handlePublish(scope.row)" v-if="scope.row.status === 0 || scope.row.status === 2" type="success" text>发布</el-button>
                    <el-button @click="handleUnpublish(scope.row)" v-if="scope.row.status === 1" type="warning" text>下线</el-button>
                    <el-button @click="handleDelete(scope.row)" type="danger" text>删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination
            style="margin-top: 10px;"
            :page-size="pagination.size"
            :pager-count="11"
            layout="prev, pager, next"
            :total="pagination.total"
            @change="handleChange"
        />
        <ArticleDialog v-model:modelValue="dialogVisible" :article="currentArticle" :categories="categories" @success="handleSuccess"/>
    </div>
</template>
<script setup>
import ArticleDialog from '@/components/ArticleDialog.vue'
import PageHead from '@/components/PageHead.vue'
import TableSearch from '@/components/TableSearch.vue'
import { categoryTree, articlePage, changeArticleStatus, deleteArticle } from '@/api/admin'
import { onMounted, reactive, ref } from 'vue'
import { getArticleDetail } from '@/api/admin'
import { ElMessageBox, ElMessage } from 'element-plus'

// 文章详情弹窗
const dialogVisible = ref(false)
// 文章详情弹窗成功回调
const handleSuccess = () => {
    dialogVisible.value = false
    handleSearch()
}
const currentArticle = ref(null)
// 编辑文章 —— 修复版
const handleEdit = (row) => {
  if (!row.id) {
    currentArticle.value = null; // 新增清空
    dialogVisible.value = true;
  } else {
    getArticleDetail(row.id).then(res => {
        currentArticle.value = res; 
        dialogVisible.value = true;   
    })
  }
}


const form = [
    { comp: 'input', prop: 'title', label: '文章标题', placeholder: '请输入文章标题' },
    { comp: 'select', prop: 'categoryId', label: '分类', placeholder: '请选择分类'},
    { comp: 'select', prop: 'status', label: '状态', placeholder: '请输入状态', options: [
        { label: '草稿', value: 0 },
        { label: '已发布', value: 1 },
        { label: '已下线', value: 2 },
    ]},
]

// 分页参数
const pagination = reactive({
    currentPage: 1,
    size: 10,
    total: 0,
})

const handleSearch = async (formData) => {

    const params = {
        ...pagination,
        ...formData,
    }

    const { records, total } = await articlePage(params)
    tableData.value = records
    pagination.total = total

}

// 分页切换
const handleChange = (page) => {
    pagination.currentPage = page
    handleSearch()
}

// 分类映射
const categoryMap = reactive({})
// 分类列表
const categories = ref([])
// 列表数据
const tableData = ref([])

const handlePublish = (row) => {
    ElMessageBox.confirm(
        `确认发布文章${row.title}吗？`,
        '确认',
        {
            confirmButtonText: '确定发布',
            cancelButtonText: '取消',
            type: 'info'
        }
    ).then(() => {
        changeArticleStatus(row.id, { status: 1 }).then(res => {
            ElMessage.success('文章发布成功')
            handleSearch()
        })
    })

}

const handleUnpublish = (row) => {
    ElMessageBox.confirm(
        `确认下线文章${row.title}吗？`,
        '确认',
        {
            confirmButtonText: '确定下线',
            cancelButtonText: '取消',
            type: 'warning'
        }
    ).then(() => {
        changeArticleStatus(row.id, { status: 2 }).then(res => {
            ElMessage.success('下线成功')
            handleSearch()
        })
    })

}

const handleDelete = (row) => {
    ElMessageBox.confirm(
        `确认删除文章${row.title}吗？`,
        '确认',
        {
            confirmButtonText: '确定删除',
            cancelButtonText: '取消',
            type: 'danger'
        }
    ).then(() => {
        deleteArticle(row.id).then(res => {
            ElMessage.success('删除成功')
            handleSearch()
        })
    })
}

onMounted(async () => {
    const data = await categoryTree()
    categories.value = data.map(item => {
        categoryMap[item.id] = item.categoryName
        return {
            label: item.categoryName,
            value: item.id
        }
    })
    form[1].options = categories.value

    // 获取文章列表
    handleSearch()
})
</script>
