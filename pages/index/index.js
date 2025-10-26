Page({
    data: {
        pageTitle: '教师主页',
        studentSectionTitle: '学生档案',
        caseSectionTitle: '推荐案例',
        buttonText: '进入 AR 训练',
        classProfiles: [
            { id: 1, className: '一年级一班', introduction: '一年级一班是一个充满活力和朝气的集体。同学们天真烂漫，积极向上，在老师们的悉心教导下，努力学习，快乐成长。大家团结友爱，互帮互助，共同营造了一个温暖和谐的班级氛围。' },
            { id: 2, className: '二年级二班', introduction: '二年级二班是一个富有创造力和凝聚力的班级。同学们思维活跃，勇于探索，在学习和各项活动中都展现了出色的表现。班级里有着浓厚的学习氛围，大家相互激励，共同进步。' },
            { id: 3, className: '三年级三班', introduction: '三年级三班是一个团结友爱、积极向上的班级。同学们热情开朗，勤奋好学，在学习和生活中都能互相帮助，共同进步。' }
        ],
        studentProfiles: [
            { id: 1, name: '张小明', age: 8, disabilityType: '自闭症', personality: '内向', reinforcer: '糖果', birthday: '2015-01-01', className: '一年级一班' },
            { id: 2, name: '李欣', age: 9, disabilityType: '多动症', personality: '活泼', reinforcer: '玩具', birthday: '2014-02-02', className: '二年级二班' },
            { id: 3, name: '王浩然', age: 7, disabilityType: '智力障碍', personality: '安静', reinforcer: '贴纸', birthday: '2016-03-15', className: '一年级一班' },
            { id: 4, name: '陈悦思琪', age: 8, disabilityType: '听力障碍', personality: '开朗', reinforcer: '绘本', birthday: '2015-05-20', className: '三年级三班' },
            { id: 5, name: '周宇航', age: 9, disabilityType: '脑瘫', personality: '坚韧', reinforcer: '音乐', birthday: '2014-08-12', className: '二年级二班' }
        ],
        recommendedCases: [
            {
                id: 1,
                title: '自闭症儿童社交干预案例',
                description: '针对自闭症儿童设计的社交技能训练方案。通过结构化游戏和情景模拟，帮助儿童建立基本社交互动能力。方案包含16周渐进式课程，涵盖眼神交流、共同注意、情绪识别等核心技能。',
                studentType: ['自闭症', 'ADHD'],
                subject: ['数学', '生活技能'],
                interventionMethod: ['ABA', '感觉统合训练']
            },
            {
                id: 2,
                title: '发育迟缓语言训练案例',
                description: '针对语言发育迟缓儿童设计的综合干预方案。结合言语治疗和家庭训练，通过图片交换系统(PECS)和情景化教学，提升语言理解和表达能力。包含发音训练、词汇扩展、简单句型等模块。',
                studentType: ['发育迟缓'],
                subject: ['语言训练'],
                interventionMethod: ['DIR地板时间']
            },
            {
                id: 3,
                title: '视觉支持策略应用案例',
                description: '针对视觉学习型特殊儿童设计的综合干预方案。通过视觉时间表、任务分解图示和社会故事等视觉支持工具，帮助儿童理解日常流程和社交规则。包含教室环境布置指南、视觉教具制作方法和家校协作实施方案。',
                studentType: ['自闭症', '智力障碍'],
                subject: ['生活适应', '社交技能'],
                interventionMethod: ['结构化教学', '视觉支持策略']
            }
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
    editClass(e) {
        const classId = e.currentTarget.dataset.id;
        wx.navigateTo({
            url: `/pages/classEdit/classEdit?id=${classId}`
        });
    },
    goToCaseDetail(e) {
        const caseId = e.currentTarget.dataset.id;
        wx.navigateTo({
            url: `/pages/caseDetail/caseDetail?id=${caseId}`
        });
    },
    addClass() {
        wx.navigateTo({ 
            url: `/pages/addClass/addClass` 
        });
    },
    classEdit(e) {
        const classId = e.currentTarget.dataset.id;
        wx.navigateTo({ url: `/pages/classEdit/classEdit?id=${classId}` });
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
    },
    navigateToStudentList() {
        wx.navigateTo({
            url: '/pages/studentList/studentList'
        });
    },
    
    // 新增案例列表跳转方法
    navigateToCaseList() {
        wx.navigateTo({
            url: '/pages/caseList/caseList'
        });
    },
    
    navigateToClassList() {
        wx.navigateTo({
            url: '/pages/classList/classList'
        });
    },

    onLoad() {
        // 初始化演示数据
        if (!wx.getStorageSync('recommendedCases')) {
            wx.setStorageSync('recommendedCases', this.data.recommendedCases);
        }
        if (!wx.getStorageSync('studentProfiles')) {
            wx.setStorageSync('studentProfiles', this.data.studentProfiles);
        }
        
        const studentProfiles = wx.getStorageSync('studentProfiles') || [];
        // studentProfiles.sort((a, b) => a.name.localeCompare(b.name)); // 移除按姓名排序
        this.setData({ studentProfiles });
        const classProfiles = wx.getStorageSync('classProfiles') || this.data.classProfiles;
        const recommendedCases = wx.getStorageSync('recommendedCases') || this.data.recommendedCases;
        this.setData({ studentProfiles, classProfiles, recommendedCases });
    },
    clearCache() {
        wx.showModal({
            title: '提示',
            content: '是否清除缓存？',
            success: function (res) {
                if (res.confirm) {
                    wx.clearStorageSync();
                    wx.showModal({
                        title: '提示',
                        content: '缓存已清除',
                        showCancel: false,
                        success: function () {
                            wx.reLaunch({
                                url: '/pages/index/index'
                            });
                        }
                    });
                }
            }
        });
    }
});