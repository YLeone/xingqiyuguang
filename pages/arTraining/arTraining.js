Page({
    data: {
        pageTitle: 'AR 训练页面',
        arContent: '显示 AR 教具：立方体，位置：中心',
        backButtonText: '返回主页'
    },
    goBack() {
        wx.navigateBack({
            success() {
                console.log('成功返回主页');
            },
            fail(err) {
                console.error('返回失败:', err);
            }
        });
    }
});    