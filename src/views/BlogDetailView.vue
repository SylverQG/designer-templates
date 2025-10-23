<template>
  <div class="blog-detail-page">
    <!-- Page Title Section -->
    <div class="banner-1 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16">
      <!-- NavBar -->
      <NavBar />
      <!-- End Navbar -->

      <!-- Page Title -->
      <div class="flex items-center py-10">
        <div class="w-full space-y-5 md:space-y-10 text-center">
          <h1
            class="3xl:text-8xl 2xl:text-7xl xl:text-6xl lg:text-4xl md:text-3xl sm:text-3xl text-xl font-Eczar font-bold leading-tight text-gray-700">
            Blog Detail
          </h1>
          <p class="text-gray-600 font-work_sans text-lg max-w-3xl mx-auto">
            Dive deeper into my thoughts and ideas
          </p>
        </div>
      </div>
    </div>

    <div class="banner-2 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16 pb-20">
      <div class="max-w-4xl mx-auto">
        <div class="blog-detail-view bg-white rounded-2xl p-8 md:p-12 shadow-md">
          <div class="blog-header mb-10 pb-6 border-b border-gray-200">
            <h1 class="blog-title text-3xl md:text-4xl font-bold text-gray-800 mb-4">{{ blog.title }}</h1>
            <div class="blog-meta flex flex-wrap items-center gap-4 text-gray-600">
              <span class="author">作者: {{ blog.author }}</span>
              <span class="date">发布日期: {{ formatDate(blog.date) }}</span>
              <div class="tags flex flex-wrap gap-2">
                <span 
                  v-for="tag in blog.tags" 
                  :key="tag" 
                  class="px-3 py-1 bg-orange-100 text-orange-800 text-sm rounded-full"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
          
          <div class="blog-content prose max-w-none" v-html="blog.content"></div>
          
          <div class="blog-footer mt-12 pt-8 border-t border-gray-200">
            <div class="actions flex flex-wrap gap-4 mb-10">
              <button 
                @click="likeBlog" 
                :disabled="liking"
                class="flex items-center gap-2 px-5 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
                :class="{ 'opacity-75 cursor-not-allowed': liking }"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>{{ blog.likes }} 赞</span>
              </button>
              <button 
                @click="shareBlog"
                class="flex items-center gap-2 px-5 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                </svg>
                <span>分享</span>
              </button>
            </div>
            
            <div class="comments-section">
              <h3 class="text-2xl font-bold text-gray-800 mb-6">评论 ({{ comments.length }})</h3>
              <div class="comment-form mb-10">
                <textarea 
                  v-model="newComment" 
                  placeholder="写下你的评论..."
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  rows="4"
                ></textarea>
                <div class="mt-4">
                  <button 
                    @click="addComment"
                    class="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
                  >
                    发布评论
                  </button>
                </div>
              </div>
              
              <div class="comments-list space-y-6">
                <div v-for="comment in comments" :key="comment.id" class="comment-item p-5 bg-white rounded-lg shadow-sm">
                  <div class="comment-author font-bold text-gray-800 mb-2">{{ comment.author }}</div>
                  <div class="comment-content text-gray-600 mb-2">{{ comment.content }}</div>
                  <div class="comment-date text-sm text-gray-400">{{ formatDate(comment.date) }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NavBar from '../components/NavBar.vue'

export default {
  name: 'BlogDetailView',
  components: {
    NavBar
  },
  data() {
    return {
      blog: {
        id: 1,
        title: '示例博客标题',
        author: '张三',
        date: '2023-06-15',
        tags: ['技术', '前端', 'Vue'],
        content: '<p>这是博客的正文内容...</p><p>更多内容会在这里展示。</p>',
        likes: 25
      },
      comments: [
        {
          id: 1,
          author: '李四',
          content: '这是一篇很棒的文章！',
          date: '2023-06-16'
        },
        {
          id: 2,
          author: '王五',
          content: '学到了很多新知识，感谢分享。',
          date: '2023-06-17'
        }
      ],
      newComment: '',
      liking: false
    }
  },
  // 添加路由监听以支持动态博客加载
  watch: {
    '$route': {
      handler(to) {
        if (to.params.id) {
          this.loadBlog(to.params.id);
        }
      },
      immediate: true
    }
  },
  methods: {
    formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' }
      return new Date(dateString).toLocaleDateString('zh-CN', options)
    },
    // 修改点赞方法以适应真实API调用
    likeBlog() {
      this.liking = true
      // 实际项目中应替换为真实的API调用
      /*
      this.$http.post(`/api/blogs/${this.blog.id}/like`)
        .then(response => {
          this.blog.likes = response.data.likes;
          this.$message.success('点赞成功！');
        })
        .catch(error => {
          this.$message.error('点赞失败，请重试');
        })
        .finally(() => {
          this.liking = false;
        });
      */
      // 模拟点赞请求
      setTimeout(() => {
        this.blog.likes++
        this.liking = false
        // this.$message.success('点赞成功！')
      }, 500)
    },
    shareBlog() {
      // this.$message.info('分享功能开发中...')
      alert('分享功能开发中...')
    },
    addComment() {
      if (!this.newComment.trim()) {
        // this.$message.warning('请输入评论内容')
        alert('请输入评论内容')
        return
      }
      
      // 实际项目中应该发送到服务器
      /*
      this.$http.post(`/api/blogs/${this.blog.id}/comments`, {
        content: this.newComment
      }).then(response => {
        this.comments.unshift(response.data);
        this.newComment = '';
        this.$message.success('评论发表成功！');
      }).catch(error => {
        this.$message.error('评论发表失败，请重试');
      });
      */
      
      const comment = {
        id: this.comments.length + 1,
        author: '当前用户',
        content: this.newComment,
        date: new Date().toISOString().slice(0, 10)
      }
      
      this.comments.unshift(comment)
      this.newComment = ''
      // this.$message.success('评论发表成功！')
      alert('评论发表成功！')
    },
    // 新增方法：加载博客详情
    loadBlog(id) {
      // 在实际项目中，这里应该是API调用
      /*
      this.$http.get(`/api/blogs/${id}`)
        .then(response => {
          this.blog = response.data;
        })
        .catch(error => {
          this.$message.error('博客加载失败');
        });
      */
      
      // 当前使用模拟数据
      console.log(`Loading blog with ID: ${id}`);
    }
  }
}
</script>

<style scoped>
/* Inherited from main.css styles */
.banner-1 {
  background-color: #ffeed9;
}

.banner-2 {
  background-color: #ffddbf;
}

.menu-button {
  color: #594f43;
}

.heading3 {
  color: #403930;
}

.blog-detail-view {
  background: #fff;
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.blog-content :deep(p) {
  margin-bottom: 1.25rem;
}

.blog-content :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: 0.25rem;
}

.blog-content :deep(code) {
  background-color: #f9fafb;
  padding: 0.125rem 0.375rem;
  border-radius: 0.125rem;
  font-family: monospace;
}

.blog-content :deep(pre) {
  background-color: #f9fafb;
  padding: 1rem;
  border-radius: 0.25rem;
  overflow-x: auto;
}

.blog-content :deep(pre code) {
  background-color: transparent;
  padding: 0;
}
</style>