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
        this.setData({
            post
        });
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
            const pages = getCurrentPages();
            const prevPage = pages[pages.length - 2];
            const posts = prevPage.data.posts;
            const index = posts.findIndex(p => p.id === post.id);
            posts[index] = post;
            prevPage.setData({
                posts
            });
        }
    }
});    