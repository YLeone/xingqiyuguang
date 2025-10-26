Page({
    data: {
        pageTitle: '社区',
        posts: [
            { id: 1, author: '当前用户', title: '自闭症教学经验分享', content: '在教学自闭症学生时，要多使用视觉辅助工具...', likes: 0, comments: [], hasLiked: false },
            { id: 2, author: '其他用户', title: '多动症学生的课堂管理', content: '对于多动症学生，课堂规则要简单明了...', likes: 0, comments: [], hasLiked: false }
        ]
    },
    uploadPost() {
        wx.navigateTo({
            url: '/pages/uploadPost/uploadPost'
        });
    },
    goToPostDetail(e) {
        const postId = e.currentTarget.dataset.id;
        wx.navigateTo({ 
            url: `/pages/postDetail/postDetail?id=${postId}` 
        });
    },
    likePost(e) {
        const postId = e.currentTarget.dataset.id;
        const posts = this.data.posts;
        const postIndex = posts.findIndex(post => post.id === postId);
        const hasLiked = wx.getStorageSync(`hasLiked_${postId}`);
        if (!hasLiked) {
            posts[postIndex].likes++;
            posts[postIndex].hasLiked = true;
            wx.setStorageSync(`hasLiked_${postId}`, true);
            this.setData({ posts });
            this.savePostData();
        }
    },
    // 保存点赞量和留言量到本地存储
    savePostData() {
        this.data.posts.forEach(post => {
            wx.setStorageSync(`likes_${post.id}`, post.likes);
            wx.setStorageSync(`comments_${post.id}`, post.comments);
        });
    },
    onShow() {
        this.savePostData();
    },
    onUnload() {
        this.savePostData();
    },
    onLoad() {
        const posts = wx.getStorageSync('posts');
        if (posts) {
            this.setData({ posts });
        }
        // 为两个帖子随机生成点赞量
        this.data.posts.forEach(post => {
            if (post.id === 1) {
                post.likes = 26;
            } else if (post.id === 2) {
                post.likes = 51;
            }
            wx.setStorageSync(`likes_${post.id}`, post.likes);
        });
        // 从本地存储读取每个帖子的点赞量和留言量
        this.data.posts.forEach(post => {
            const likes = wx.getStorageSync(`likes_${post.id}`);
            const comments = wx.getStorageSync(`comments_${post.id}`);
            const hasLiked = wx.getStorageSync(`hasLiked_${post.id}`);
            if (likes!== null) {
                post.likes = likes;
            }
            if (comments!== null) {
                post.comments = comments;
            }
            if (hasLiked!== null) {
                post.hasLiked = hasLiked;
            }
        });
        this.setData({ posts: this.data.posts });
        // 禁用已点赞帖子的点赞按钮
        const postsWithDisabledLikes = this.data.posts.map(post => {
            const hasLiked = wx.getStorageSync(`hasLiked_${post.id}`);
            return {
              ...post,
              isLikeDisabled: hasLiked
            };
          });
          this.setData({ posts: postsWithDisabledLikes });
    },
    deletePost(e) {
        const postId = e.currentTarget.dataset.id;
        const newPosts = this.data.posts.filter(post => post.id!== postId);
        this.setData({ posts: newPosts });
        wx.setStorageSync('posts', newPosts);
        wx.reLaunch({ url: '/pages/community/community' });
    }
});