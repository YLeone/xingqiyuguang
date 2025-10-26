Page({
    data: {
        pageTitle: '上传帖子',
        saveButtonText: '保存',
        post: {
            title: '',
            content: ''
        },
        filePath: ''
    },
    onTitleInput(e) {
        this.setData({
            'post.title': e.detail.value
        });
    },
    onContentInput(e) {
        this.setData({
            'post.content': e.detail.value
        });
    },
    chooseFile() {
        wx.chooseMessageFile({
            count: 1,
            type: 'all',
            success: (res) => {
                this.setData({
                    filePath: res.tempFiles[0].path
                });
            },
            fail: (err) => {
                console.error('选择文件失败:', err);
            }
        });
    },
    removeFile() {
        this.setData({
            filePath: ''
        });
    },
    savePost() {
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        const newPost = { 
            id: new Date().getTime(), 
            author: '当前用户', 
            ...this.data.post, 
            filePath: this.data.filePath, 
            likes: 0, 
            comments: [], 
            hasLiked: false 
        };
        const newPosts = [...prevPage.data.posts, newPost];
        prevPage.setData({ posts: newPosts });
        wx.setStorageSync('newPosts', newPosts); // 保存到本地存储
        wx.navigateBack();
    }
});