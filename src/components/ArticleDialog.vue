<template>
    <el-dialog :title="isEdit ? '编辑文章' : '新增文章' " v-model="dialogVisible" width="80%" @close="handleClose">
        <el-form :model="formData" :rules="rules" ref="formRef" label-width="120px">
            <el-form-item label="文章标题" prop="title">
                <el-input v-model="formData.title" placeholder="请输入文章标题" maxlength="50" show-word-limit clearable/>
            </el-form-item>
            <el-form-item label="所属分类" prop="categoryId">
                <el-select v-model="formData.categoryId" placeholder="请选择所属分类">
                    <el-option v-for="item in categories" :key="item.id" :label="item.label" :value="item.value" />
                </el-select>
            </el-form-item>
            <el-form-item label="文章摘要" prop="summary">
                <el-input type="textarea" v-model="formData.summary" placeholder="请输入文章摘要(可选)" maxlength="1000" show-word-limit :rows="4"/>
            </el-form-item>
            <el-form-item label="标签" prop="tags">
                <el-select v-model="formData.tagArray" placeholder="请输入标签" maxlength="50" multiple filterable allow-create style="width: 100%;" >
                    <el-option v-for="tag in commonTags" :key="tag" :label="tag" :value="tag" />
                </el-select> 
            </el-form-item>
            <el-form-item label="封面图片">
                <div  class="cover-upload">
                    <el-upload :show-file-list="false" class="avatar-uploader" action="#" :before-upload="beforeUpload" :http-request="handleUploadRequest" accept="image/*">
                        <div v-if="!imgUrl" class="cover-placeholder">
                            <p>点击上传封面图片</p>
                        </div>
                        <div v-else class="cover-image">
                            <img :src="imgUrl" alt="封面图片" />    
                        </div>
                    </el-upload>
                    <div v-if="imgUrl" class="cover-remove">
                        <el-button type="danger" size="mini" @click="handleRemove">移除封面</el-button>
                    </div>
                </div>
            </el-form-item>
            <el-form-item label="文章内容" prop="content">
                <RichTextEditor 
                @create="createEditor"
                v-model="formData.content" placeholder="请输入文章内容" :maxCharCount="1000" :showWordCount="true" :height="500" @change="handleChange"/>
            </el-form-item>
        </el-form>
        <div v-if="btnPreview" class="preview-container">
            <h3>文章预览</h3>
            <div class="preview-content" v-html="formData.content"></div>
        </div>
        <template #footer>
            <el-button @click="btnPreview = !btnPreview">{{ btnPreview ? '隐藏预览' : '预览文章' }}</el-button>
            <el-button @click="handleClose">取消</el-button>
            <el-button type="primary" @click="handleSubmit" :loading="loading">{{ isEdit ? '更新文章' : '新增文章' }}</el-button>
        </template>
    </el-dialog>
</template>
<script setup>
import { ref, reactive, computed, nextTick, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { uploadFile, createArticle, updateArticle } from '@/api/admin'
import { fileBaseUrl } from '@/config'
import RichTextEditor from '@/components/RichTextEditor.vue'
console.log('我被创建了')
const props = defineProps({
    modelValue: {
        type: Boolean,
        default: false
    },
    categories: {
        type: Array,
        default: () => []
    },
    article: {
        type: Object,
        default: null
    }
})

const formRef = ref(null)

const emit = defineEmits(['update:modelValue', 'success'])

const dialogVisible = computed({
    get: () => props.modelValue,
    set: (val) => {
        emit('update:modelValue', val)
    }
})

// const isEdit = computed(() => !!props.article?.id)
const isEdit = computed(() => {
  return !!props.article?.id
})

const businessId = ref(null)
// 监听编辑数据
watch(() => props.article, (newVal) => {
    if (newVal) {
        nextTick(() => {
            Object.assign(formData, newVal)
            businessId.value = newVal.id
            imgUrl.value = fileBaseUrl + newVal.coverImage
        })
        
    }
})

const handleClose = () => {
    formRef.value.resetFields()
    businessId.value = null
    handleRemove()
    formData.tagArray = []
    dialogVisible.value = false
    // emit('update:modelValue', false)
}

const formData = reactive({
    title: '',
    content: '',
    coverImage: '',
    categoryId: 1,
    summary: '',
    tags: '',
    id: '', 
})

const rules = {
    title: [
        { required: true, message: '请输入文章标题', trigger: 'blur' }
    ],
    content: [
        { required: true, message: '请输入文章内容', trigger: 'blur' },
        { min: 10, max: 1000, message: '文章内容长度必须在10到1000之间', trigger: 'blur' }
    ],
    coverImage: [
        { required: true, message: '请上传文章封面', trigger: 'blur' }
    ],
    categoryId: [
        { required: true, message: '请选择文章分类', trigger: 'blur' }
    ],
}

const commonTags = [
    '情绪管理', '焦虑', '压力', '压力管理', '压力解决', '压力经验', '压力总结', '压力分享', '压力知识',
    '放松','生活技巧',
]


const imgUrl = ref('');
const beforeUpload = (file) => {
    const isImage = file.type.startsWith('image/');
    const isLt5M = file.size / 1024 / 1024 < 5;
    if (!isImage) {
        ElMessage.error('请上传图片文件');
        return false;
    }
    if (!isLt5M) {
        ElMessage.error('图片大小不能超过5MB');
        return false;
    }
    return true;
}

const handleUploadRequest = async ({ file }) => {
    businessId.value = crypto.randomUUID();
    const fileRes = await uploadFile(file, {
        businessId: businessId.value,  
    })
    console.log(fileRes)
    imgUrl.value = fileBaseUrl + fileRes.filePath
    formData.coverImage = fileRes.filePath
}
const handleRemove = () => {
    imgUrl.value = ''
    formData.coverImage = ''
}
const handleChange = (val) => {
    formData.content = val
}
const editorInstance = ref(null)
const createEditor = (editor) => {
    editorInstance.value = editor
    if (formData.content) {
        nextTick(() => {
            editor.setHtml(formData.content)
        })
    }
}

const btnPreview = ref(false)
const loading = ref(false)

const handleSubmit = () => {
    formRef.value.validate((valid, fields) => {
        if (valid) {
            loading.value = true
        }
        const submitData = {
            ...formData,
            tags: formData.tagArray.join(',')
        }
        delete submitData.tagArray

        if (!isEdit.value) {
            submitData.id = null;
            createArticle(submitData).then(res => {
                loading.value = false
                emit('success')
            })
        } else {
            updateArticle(props.article.id, submitData).then(res => {
                loading.value = false
                emit('success')
            })
        }
    })
}

</script>
<style scoped lang="scss">
.cover-placeholder {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100px;
    border: 1px solid #ccc;
    border-radius: 4px;
}
.cover-image {
    width: 100px;
    height: 100px;
    border-radius: 4px;
    overflow: hidden;
}
</style>
