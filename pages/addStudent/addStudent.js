Page({
    data: {
        pageTitle: '新增学生',
        saveButtonText: '保存',
        student: {
            name: '',
            age: '',
            disabilityType: '',
            personality: '',
            reinforcer: ''
        }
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
        const newStudent = {
            id: new Date().getTime(),
            ...this.data.student
        };
        const newStudentProfiles = [...prevPage.data.studentProfiles, newStudent];
        prevPage.setData({
            studentProfiles: newStudentProfiles
        });
        wx.navigateBack();
    }
});    