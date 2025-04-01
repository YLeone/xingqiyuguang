Page({
    data: {
        pageTitle: '编辑学生资料',
        saveButtonText: '保存',
        student: {
            name: '',
            age: '',
            disabilityType: '',
            personality: '',
            reinforcer: ''
        }
    },
    onLoad(options) {
        const studentId = parseInt(options.id);
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        const student = prevPage.data.studentProfiles.find(s => s.id === studentId);
        this.setData({
            student: {
                ...student,
                personality: student.personality || '',
                reinforcer: student.reinforcer || ''
            }
        });
    },
    onNameInput(e) {
        this.setData({
            'student.name': e.detail.value
        });
    },
    onAgeInput(e) {
        this.setData({
            'student.age': e.detail.value
        });
    },
    onDisabilityInput(e) {
        this.setData({
            'student.disabilityType': e.detail.value
        });
    },
    onPersonalityInput(e) {
        this.setData({
            'student.personality': e.detail.value
        });
    },
    onReinforcerInput(e) {
        this.setData({
            'student.reinforcer': e.detail.value
        });
    },
    saveStudent() {
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        const studentIndex = prevPage.data.studentProfiles.findIndex(s => s.id === this.data.student.id);
        const newStudentProfiles = [...prevPage.data.studentProfiles];
        newStudentProfiles[studentIndex] = this.data.student;
        prevPage.setData({
            studentProfiles: newStudentProfiles
        });
        wx.navigateBack();
    }
});    