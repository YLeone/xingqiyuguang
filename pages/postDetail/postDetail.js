Page({
    data: {
        pageTitle: '帖子详情',
        post: {},
        commentInput: ''
    },
    onLoad(options) {
        const postId = parseInt(options.id);
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        const post = prevPage.data.posts.find(p => p.id === postId);
        // 从本地存储中获取留言数据
        const comments = wx.getStorageSync(`comments_${postId}`) || [];
        post.comments = comments;
        this.setData({ post });
        // 为两个帖子生成留言
        if (postId === 1) {
            const comments1 = ['其他用户 1：这个经验很实用，感谢分享！', '其他用户 2：我也有类似的经历，确实如此。'];
            wx.setStorageSync(`comments_${postId}`, comments1);
            post.comments = comments1;
            post.filePath = '/images/community.png'; // 设置帖子 1 的图片路径
        } else if (postId === 2) {
            const comments2 = ['其他用户 3：规则简单明了很重要！', '其他用户 4：学到了，回去试试。'];
            wx.setStorageSync(`comments_${postId}`, comments2);
            post.comments = comments2;
        }
        // 读取附件路径
        if (post.filePath) {
            this.setData({ filePath: post.filePath });
        }
    },
    likePost() {
        const post = this.data.post;
        if (post.hasLiked) {
            post.likes--;
        } else {
            post.likes++;
        }
        post.hasLiked =!post.hasLiked;
        this.setData({
            post
        });
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        const posts = prevPage.data.posts;
        const index = posts.findIndex(p => p.id === post.id);
        posts[index] = post;
        prevPage.setData({
            posts
        });
    },
    onCommentInput(e) {
        this.setData({
            commentInput: e.detail.value
        });
    },
    addComment() {
        const comment = this.data.commentInput;
        if (comment) {
            const post = this.data.post;
            post.comments.push(comment);
            this.setData({
                post,
                commentInput: ''
            });
            // 将留言数据保存到本地存储
            wx.setStorageSync(`comments_${post.id}`, post.comments);
            const pages = getCurrentPages();
            const prevPage = pages[pages.length - 2];
            const posts = prevPage.data.posts;
            const index = posts.findIndex(p => p.id === post.id);
            posts[index] = post;
            prevPage.setData({
                posts
            });
        }
    },
    deleteComment(e) {
        const commentIndex = e.currentTarget.dataset.index;
        const post = this.data.post;
        const currentUser = '当前用户'; // 假设当前用户信息可以这样获取
        const commentAuthor = post.comments[commentIndex].split('：')[0];
        if (commentAuthor === currentUser) {
            const newComments = post.comments.filter((_, i) => i !== commentIndex);
            post.comments = newComments;
            this.setData({ post });
            wx.setStorageSync('post_' + post.id, post);
            wx.setStorageSync(`comments_${post.id}`, newComments);
            // 同步更新社区页面的帖子列表
            const app = getApp();
            app.globalData.posts = app.globalData.posts.map(p => {
              if (p.id === post.id) return post;
              return p;
            });
            wx.setStorageSync('global_posts', app.globalData.posts);
            const pages = getCurrentPages();
            const prevPage = pages[pages.length - 2];
            const posts = prevPage.data.posts;
            const index = posts.findIndex(p => p.id === post.id);
            posts[index] = post;
            prevPage.setData({ posts });
            wx.showToast({ title: '删除成功' });
            return; // 添加返回语句，避免继续执行后续代码
        } else {
            wx.showToast({ 
                title: '你只能删除自己的留言',
                icon: 'none',
                duration: 2000
            });
        }
    },
    previewImage() {
        wx.previewImage({
            current: this.data.post.filePath, // 当前显示图片的http链接
            urls: [this.data.post.filePath] // 需要预览的图片http链接列表
        });
    }
});