Page({
    data: {
        pageTitle: '学生管理'
    },
    goToClassManagement() {
        wx.navigateTo({
            url: '/pages/classManagement/classManagement'
        });
    }
});    