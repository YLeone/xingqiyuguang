Page({
    data: {
        pageTitle: '案例详情',
        case: {
            title: '',
            description: '',
            studentType: [],
            subject: [],
            interventionMethod: []
        }
    },
    onLoad(options) {
        const caseId = parseInt(options.id);
        const cases = wx.getStorageSync('recommendedCases') || [];
        const caseItem = cases.find(c => c.id === caseId) || {};
        
        if (!caseItem.id) {
            wx.showToast({
                title: '案例不存在',
                icon: 'none'
            });
            setTimeout(() => wx.navigateBack(), 1500);
        }

        this.setData({
            'case.title': caseItem.title || '未命名案例',
            'case.description': caseItem.description || '暂无描述',
            'case.studentType': caseItem.studentType || [],
            'case.subject': caseItem.subject || [],
            'case.interventionMethod': caseItem.interventionMethod || []
        });
    }
});