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
    deletePost(e) {
        const postId = e.currentTarget.dataset.id;
        const newPosts = this.data.posts.filter(post => post.id!== postId);
        this.setData({
            posts: newPosts
        });
    }
});    