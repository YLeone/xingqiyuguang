Page({
    data: {
        pageTitle: '教师主页',
        studentSectionTitle: '学生档案',
        caseSectionTitle: '推荐案例',
        buttonText: '进入 AR 训练',
        studentProfiles: [
            { id: 1, name: '学生 1', age: 8, disabilityType: '自闭症', personality: '内向', reinforcer: '糖果' },
            { id: 2, name: '学生 2', age: 9, disabilityType: '多动症', personality: '活泼', reinforcer: '玩具' }
        ],
        recommendedCases: [
            { id: 1, title: '自闭症学生的社交训练案例', description: '针对自闭症学生的社交能力提升训练方案' },
            { id: 2, title: '多动症学生的注意力训练案例', description: '帮助多动症学生提高注意力的训练方法' }
        ]
    },
    addStudent() {
        wx.navigateTo({
            url: '/pages/addStudent/addStudent'
        });
    },
    editStudent(e) {
        const studentId = e.currentTarget.dataset.id;
        wx.navigateTo({
            url: `/pages/studentEdit/studentEdit?id=${studentId}`
        });
    },
    goToCaseDetail(e) {
        const caseId = e.currentTarget.dataset.id;
        wx.navigateTo({
            url: `/pages/caseDetail/caseDetail?id=${caseId}`
        });
    },
    goToARTraining() {
        wx.navigateTo({
            url: '/pages/arTraining/arTraining',
            success() {
                console.log('成功跳转到 AR 训练页面');
            },
            fail(err) {
                console.error('跳转失败:', err);
            }
        });
    }
});    