Page({
  data: {
    models: ['立方体', '球体', '圆柱体'],
    backButtonText: '返回主页',
    pageTitle: 'AR训练',
    currentModelIndex: 0,
    modelRotation: 0, // 初始化旋转角度
    interactionCount: 0,
    timer: null, // 新增：计时器
    elapsedTime: 0, // 新增：已用时间
    timerButtonText: '暂停计时' // 新增：初始按钮文字
  },
  goBack() {

    wx.navigateBack({
      success() {

      },
      fail(err) {

      }
    });
  },
  startARInteraction() {
    this.setData({
      interactionCount: this.data.interactionCount + 1
    });
    console.log('AR 交互次数:', this.data.interactionCount);
  },
  startTimer() {
    this.setData({ timer: setInterval(() => {
      this.setData({ elapsedTime: this.data.elapsedTime + 1 });

    }, 1000) });
  },
  stopTimer() {
    clearInterval(this.data.timer);
    this.setData({ timer: null });
  },
  toggleTimer() {
    if (this.data.timer) {
      this.stopTimer();
      this.setData({ timerButtonText: '继续计时' });
    } else {
      this.startTimer();
      this.setData({ timerButtonText: '暂停计时' });
    }
  },
  onReady() {
    const ctx = wx.createCanvasContext('cubeCanvas');
    // 绘制立方体的代码
    const cubeSize = 100;
    const centerX = 150;
    const centerY = 150;
    const zOffset = 50;

    // 前面
    ctx.beginPath();
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(this.data.modelRotation * Math.PI / 180);
    ctx.translate(-centerX, -centerY);
    
    ctx.moveTo(centerX - cubeSize / 2, centerY - cubeSize / 2);
    ctx.lineTo(centerX + cubeSize / 2, centerY - cubeSize / 2);
    ctx.lineTo(centerX + cubeSize / 2, centerY + cubeSize / 2);
    ctx.lineTo(centerX - cubeSize / 2, centerY + cubeSize / 2);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // 后面
    ctx.beginPath();
    ctx.moveTo(centerX - cubeSize / 2 + zOffset, centerY - cubeSize / 2 + zOffset);
    ctx.lineTo(centerX + cubeSize / 2 + zOffset, centerY - cubeSize / 2 + zOffset);
    ctx.lineTo(centerX + cubeSize / 2 + zOffset, centerY + cubeSize / 2 + zOffset);
    ctx.lineTo(centerX - cubeSize / 2 + zOffset, centerY + cubeSize / 2 + zOffset);
    ctx.closePath();
    ctx.stroke();

    // 连接前面和后面的线条
    ctx.beginPath();
    ctx.moveTo(centerX - cubeSize / 2, centerY - cubeSize / 2);
    ctx.lineTo(centerX - cubeSize / 2 + zOffset, centerY - cubeSize / 2 + zOffset);
    ctx.moveTo(centerX + cubeSize / 2, centerY - cubeSize / 2);
    ctx.lineTo(centerX + cubeSize / 2 + zOffset, centerY - cubeSize / 2 + zOffset);
    ctx.moveTo(centerX + cubeSize / 2, centerY + cubeSize / 2);
    ctx.lineTo(centerX + cubeSize / 2 + zOffset, centerY + cubeSize / 2 + zOffset);
    ctx.moveTo(centerX - cubeSize / 2, centerY + cubeSize / 2);
    ctx.lineTo(centerX - cubeSize / 2 + zOffset, centerY + cubeSize / 2 + zOffset);
    ctx.stroke();

    ctx.draw();
  },
  onLoad() {
    this.startTimer();
  },
  switchModel() {
    const newIndex = (this.data.currentModelIndex + 1) % this.data.models.length;
    this.setData({ 
      currentModelIndex: newIndex
    }, () => {
      // 在setData回调中执行确保状态更新
      this.renderModel();
    });
  },

  rotateModel() {
    const rotation = this.data.modelRotation + 90;
    this.setData({ modelRotation: rotation });
    this.renderModel();
  },

  performInteraction() {
    this.setData({ interactionCount: this.data.interactionCount + 1 });
    this.rotateModel();
  },

  renderModel() {
    const ctx = wx.createCanvasContext('cubeCanvas');
    ctx.clearRect(0, 0, 300, 300);
    ctx.draw(); // 立即执行清空操作
    
    const modelType = this.data.models[this.data.currentModelIndex];
    
    // 使用setTimeout确保渲染时序正确
    setTimeout(() => {
      const newCtx = wx.createCanvasContext('cubeCanvas');
      if(modelType === '立方体') {
        this.drawCube(newCtx);
      } else if(modelType === '球体') {
        this.drawSphere(newCtx);
      } else {
        this.drawCylinder(newCtx);
      }
      newCtx.draw();
    }, 50);
  },
  
  drawCube(ctx) {
    const cubeSize = 100;
    const centerX = 150;
    const centerY = 150;
    const zOffset = 50;

    // 前面
    ctx.beginPath();
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(this.data.modelRotation * Math.PI / 180);
    ctx.translate(-centerX, -centerY);
    
    ctx.moveTo(centerX - cubeSize / 2, centerY - cubeSize / 2);
    ctx.lineTo(centerX + cubeSize / 2, centerY - cubeSize / 2);
    ctx.lineTo(centerX + cubeSize / 2, centerY + cubeSize / 2);
    ctx.lineTo(centerX - cubeSize / 2, centerY + cubeSize / 2);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // 后面
    ctx.beginPath();
    ctx.moveTo(centerX - cubeSize / 2 + zOffset, centerY - cubeSize / 2 + zOffset);
    ctx.lineTo(centerX + cubeSize / 2 + zOffset, centerY - cubeSize / 2 + zOffset);
    ctx.lineTo(centerX + cubeSize / 2 + zOffset, centerY + cubeSize / 2 + zOffset);
    ctx.lineTo(centerX - cubeSize / 2 + zOffset, centerY + cubeSize / 2 + zOffset);
    ctx.closePath();
    ctx.stroke();

    // 连接线
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(this.data.modelRotation * Math.PI / 180);
    ctx.translate(-centerX, -centerY);
    
    ctx.beginPath();
    ctx.moveTo(centerX - cubeSize / 2, centerY - cubeSize / 2);
    ctx.lineTo(centerX - cubeSize / 2 + zOffset, centerY - cubeSize / 2 + zOffset);
    ctx.moveTo(centerX + cubeSize / 2, centerY - cubeSize / 2);
    ctx.lineTo(centerX + cubeSize / 2 + zOffset, centerY - cubeSize / 2 + zOffset);
    ctx.moveTo(centerX + cubeSize / 2, centerY + cubeSize / 2);
    ctx.lineTo(centerX + cubeSize / 2 + zOffset, centerY + cubeSize / 2 + zOffset);
    ctx.moveTo(centerX - cubeSize / 2, centerY + cubeSize / 2);
    ctx.lineTo(centerX - cubeSize / 2 + zOffset, centerY + cubeSize / 2 + zOffset);
    ctx.stroke();
    ctx.restore();
  },
  
  drawSphere(ctx) {
    // 使用更复杂的算法绘制立体球体
    const radius = 50;
    const centerX = 150;
    const centerY = 150;
    const slices = 16;
    const stacks = 8;
    for (let i = 0; i < stacks; i++) {
      const lat0 = Math.PI * (-0.5 + (i / stacks));
      const z0 = Math.sin(lat0);
      const zr0 = Math.cos(lat0);
      const lat1 = Math.PI * (-0.5 + ((i + 1) / stacks));
      const z1 = Math.sin(lat1);
      const zr1 = Math.cos(lat1);
      ctx.beginPath();
      for (let j = 0; j < slices; j++) {
        const lng0 = 2 * Math.PI * (j / slices);
        const x0 = Math.cos(lng0);
        const y0 = Math.sin(lng0);
        const lng1 = 2 * Math.PI * ((j + 1) / slices);
        const x1 = Math.cos(lng1);
        const y1 = Math.sin(lng1);
        ctx.moveTo(centerX + radius * x0 * zr0, centerY + radius * y0 * zr0);
        ctx.lineTo(centerX + radius * x0 * zr1, centerY + radius * y0 * zr1);
        ctx.lineTo(centerX + radius * x1 * zr1, centerY + radius * y1 * zr1);
        ctx.lineTo(centerX + radius * x1 * zr0, centerY + radius * y1 * zr0);
        ctx.closePath();
        ctx.stroke();
      }
    }
  },
  
  drawCylinder(ctx) {
    // 使用更复杂的算法绘制立体圆柱体
    const radius = 50;
    const centerX = 150;
    const centerY = 150;
    const height = 60;
    const slices = 16;
    // 绘制顶部圆形
    ctx.beginPath();
    for (let i = 0; i < slices; i++) {
      const angle0 = 2 * Math.PI * (i / slices);
      const angle1 = 2 * Math.PI * ((i + 1) / slices);
      const x0 = centerX + radius * Math.cos(angle0);
      const y0 = centerY - radius * Math.sin(angle0);
      const x1 = centerX + radius * Math.cos(angle1);
      const y1 = centerY - radius * Math.sin(angle1);
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.closePath();
      ctx.stroke();
    }
    // 绘制侧面
    for (let i = 0; i < slices; i++) {
      const angle0 = 2 * Math.PI * (i / slices);
      const angle1 = 2 * Math.PI * ((i + 1) / slices);
      const x0 = centerX + radius * Math.cos(angle0);
      const y0 = centerY - radius * Math.sin(angle0);
      const x1 = centerX + radius * Math.cos(angle1);
      const y1 = centerY - radius * Math.sin(angle1);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x0, y0 + height);
      ctx.lineTo(x1, y1 + height);
      ctx.lineTo(x1, y1);
      ctx.closePath();
      ctx.stroke();
    }
    // 绘制底部圆形
    ctx.beginPath();
    for (let i = 0; i < slices; i++) {
      const angle0 = 2 * Math.PI * (i / slices);
      const angle1 = 2 * Math.PI * ((i + 1) / slices);
      const x0 = centerX + radius * Math.cos(angle0);
      const y0 = centerY + height - radius * Math.sin(angle0);
      const x1 = centerX + radius * Math.cos(angle1);
      const y1 = centerY + height - radius * Math.sin(angle1);
      ctx.moveTo(centerX, centerY + height);
      ctx.lineTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.closePath();
      ctx.stroke();
    }
  },

  operateModel() {
    // 实际模型操作逻辑
    console.log('执行模型交互操作');
  },
});