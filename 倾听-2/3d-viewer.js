// 3D角色展示JavaScript文件

let scene, camera, renderer, controls;
let characterGroup;
let currentEmotion = 'happy';
let autoRotate = false;
let particles = [];

// 初始化3D场景
function init3DScene() {
    const container = document.getElementById('canvas-container');
    
    // 创建场景
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfff8f0);
    
    // 创建相机
    camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    camera.position.set(0, 0, 5);
    
    // 创建渲染器
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    // 添加控制器
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.rotateSpeed = 0.5;
    controls.minDistance = 3;
    controls.maxDistance = 10;
    
    // 添加光源
    setupLighting();
    
    // 创建角色
    createCharacter();
    
    // 添加粒子效果
    createParticles();
    
    // 隐藏加载动画
    document.getElementById('loadingSpinner').style.display = 'none';
    
    // 添加到容器
    container.appendChild(renderer.domElement);
    
    // 开始渲染循环
    animate();
}

// 设置光照
function setupLighting() {
    // 环境光
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    // 主光源
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);
    
    // 补充光源
    const fillLight = new THREE.DirectionalLight(0xffb6c1, 0.3);
    fillLight.position.set(-5, 0, 5);
    scene.add(fillLight);
}

// 创建角色
function createCharacter() {
    characterGroup = new THREE.Group();
    
    // 创建身体
    createBody();
    
    // 创建头部
    createHead();
    
    // 创建头发
    createHair();
    
    // 创建四肢
    createLimbs();
    
    // 创建表情
    createExpression();
    
    scene.add(characterGroup);
}

// 创建身体
function createBody() {
    // 身体主体
    const bodyGeometry = new THREE.CylinderGeometry(0.8, 1, 2, 8);
    const bodyMaterial = new THREE.MeshPhongMaterial({
        color: 0xffb6c1,
        shininess: 30
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = -1;
    body.castShadow = true;
    characterGroup.add(body);
    
    // 裙子
    const skirtGeometry = new THREE.CylinderGeometry(1.2, 1.5, 1, 8);
    const skirtMaterial = new THREE.MeshPhongMaterial({
        color: 0xffc0cb,
        shininess: 20
    });
    const skirt = new THREE.Mesh(skirtGeometry, skirtMaterial);
    skirt.position.y = -2;
    skirt.castShadow = true;
    characterGroup.add(skirt);
    
    // 装饰蝴蝶结
    const bowGeometry = new THREE.TorusGeometry(0.3, 0.1, 8, 16);
    const bowMaterial = new THREE.MeshPhongMaterial({
        color: 0xffffff
    });
    const bow = new THREE.Mesh(bowGeometry, bowMaterial);
    bow.position.set(0.8, 0.5, 0);
    bow.rotation.z = Math.PI / 4;
    characterGroup.add(bow);
}

// 创建头部
function createHead() {
    // 头部主体
    const headGeometry = new THREE.SphereGeometry(0.8, 16, 16);
    const headMaterial = new THREE.MeshPhongMaterial({
        color: 0xfff8f0,
        shininess: 50
    });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 1.2;
    head.castShadow = true;
    characterGroup.add(head);
    
    // 创建面部特征容器
    const faceGroup = new THREE.Group();
    faceGroup.position.y = 1.2;
    characterGroup.add(faceGroup);
}

// 创建头发
function createHair() {
    // 主发型
    const hairGeometry = new THREE.SphereGeometry(0.9, 16, 16);
    const hairMaterial = new THREE.MeshPhongMaterial({
        color: 0xffb6c1
    });
    const hair = new THREE.Mesh(hairGeometry, hairMaterial);
    hair.position.y = 1.3;
    hair.scale.y = 1.2;
    characterGroup.add(hair);
    
    // 刘海
    const bangsGeometry = new THREE.SphereGeometry(0.85, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    const bangs = new THREE.Mesh(bangsGeometry, hairMaterial);
    bangs.position.y = 1.5;
    bangs.position.z = 0.3;
    characterGroup.add(bangs);
    
    // 发饰
    const hairDecoGeometry = new THREE.SphereGeometry(0.1, 8, 8);
    const hairDecoMaterial = new THREE.MeshPhongMaterial({
        color: 0xffffff
    });
    
    for (let i = 0; i < 3; i++) {
        const deco = new THREE.Mesh(hairDecoGeometry, hairDecoMaterial);
        deco.position.set(
            Math.cos(i * Math.PI * 2 / 3) * 0.7,
            1.8,
            Math.sin(i * Math.PI * 2 / 3) * 0.7
        );
        characterGroup.add(deco);
    }
}

// 创建四肢
function createLimbs() {
    // 手臂
    const armGeometry = new THREE.CylinderGeometry(0.15, 0.2, 1.5, 8);
    const armMaterial = new THREE.MeshPhongMaterial({
        color: 0xfff8f0
    });
    
    const leftArm = new THREE.Mesh(armGeometry, armMaterial);
    leftArm.position.set(-1.2, 0, 0);
    leftArm.rotation.z = Math.PI / 6;
    leftArm.castShadow = true;
    characterGroup.add(leftArm);
    
    const rightArm = new THREE.Mesh(armGeometry, armMaterial);
    rightArm.position.set(1.2, 0, 0);
    rightArm.rotation.z = -Math.PI / 6;
    rightArm.castShadow = true;
    characterGroup.add(rightArm);
    
    // 手
    const handGeometry = new THREE.SphereGeometry(0.2, 8, 8);
    const leftHand = new THREE.Mesh(handGeometry, armMaterial);
    leftHand.position.set(-1.5, -0.7, 0);
    characterGroup.add(leftHand);
    
    const rightHand = new THREE.Mesh(handGeometry, armMaterial);
    rightHand.position.set(1.5, -0.7, 0);
    characterGroup.add(rightHand);
    
    // 腿
    const legGeometry = new THREE.CylinderGeometry(0.2, 0.25, 1.5, 8);
    const legMaterial = new THREE.MeshPhongMaterial({
        color: 0xfff8f0
    });
    
    const leftLeg = new THREE.Mesh(legGeometry, legMaterial);
    leftLeg.position.set(-0.4, -3, 0);
    leftLeg.castShadow = true;
    characterGroup.add(leftLeg);
    
    const rightLeg = new THREE.Mesh(legGeometry, legMaterial);
    rightLeg.position.set(0.4, -3, 0);
    rightLeg.castShadow = true;
    characterGroup.add(rightLeg);
    
    // 脚
    const footGeometry = new THREE.BoxGeometry(0.3, 0.1, 0.5);
    const leftFoot = new THREE.Mesh(footGeometry, legMaterial);
    leftFoot.position.set(-0.4, -3.8, 0.2);
    characterGroup.add(leftFoot);
    
    const rightFoot = new THREE.Mesh(footGeometry, legMaterial);
    rightFoot.position.set(0.4, -3.8, 0.2);
    characterGroup.add(rightFoot);
}

// 创建表情
function createExpression() {
    const faceGroup = new THREE.Group();
    faceGroup.position.y = 1.2;
    characterGroup.add(faceGroup);
    
    // 眼睛
    const eyeGeometry = new THREE.SphereGeometry(0.15, 16, 16);
    const eyeMaterial = new THREE.MeshPhongMaterial({
        color: 0x000000
    });
    
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-0.25, 0.1, 0.7);
    faceGroup.add(leftEye);
    
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(0.25, 0.1, 0.7);
    faceGroup.add(rightEye);
    
    // 眼睛高光
    const highlightGeometry = new THREE.SphereGeometry(0.05, 8, 8);
    const highlightMaterial = new THREE.MeshPhongMaterial({
        color: 0xffffff
    });
    
    const leftHighlight = new THREE.Mesh(highlightGeometry, highlightMaterial);
    leftHighlight.position.set(-0.2, 0.15, 0.75);
    faceGroup.add(leftHighlight);
    
    const rightHighlight = new THREE.Mesh(highlightGeometry, highlightMaterial);
    rightHighlight.position.set(0.3, 0.15, 0.75);
    faceGroup.add(rightHighlight);
    
    // 嘴巴
    const mouthGeometry = new THREE.SphereGeometry(0.08, 16, 16);
    const mouthMaterial = new THREE.MeshPhongMaterial({
        color: 0xff69b4
    });
    const mouth = new THREE.Mesh(mouthGeometry, mouthMaterial);
    mouth.position.set(0, -0.15, 0.7);
    mouth.scale.set(1, 0.5, 0.5);
    faceGroup.add(mouth);
    
    // 腮红
    const blushGeometry = new THREE.SphereGeometry(0.1, 16, 16);
    const blushMaterial = new THREE.MeshPhongMaterial({
        color: 0xffb6c1,
        transparent: true,
        opacity: 0.6
    });
    
    const leftBlush = new THREE.Mesh(blushGeometry, blushMaterial);
    leftBlush.position.set(-0.4, -0.05, 0.65);
    leftBlush.scale.set(1, 0.7, 0.3);
    faceGroup.add(leftBlush);
    
    const rightBlush = new THREE.Mesh(blushGeometry, blushMaterial);
    rightBlush.position.set(0.4, -0.05, 0.65);
    rightBlush.scale.set(1, 0.7, 0.3);
    faceGroup.add(rightBlush);
}

// 创建粒子效果
function createParticles() {
    const particleGeometry = new THREE.SphereGeometry(0.02, 8, 8);
    const particleMaterial = new THREE.MeshBasicMaterial({
        color: 0xffb6c1,
        transparent: true,
        opacity: 0.6
    });
    
    for (let i = 0; i < 50; i++) {
        const particle = new THREE.Mesh(particleGeometry, particleMaterial);
        particle.position.set(
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10
        );
        particle.userData = {
            velocity: new THREE.Vector3(
                (Math.random() - 0.5) * 0.02,
                (Math.random() - 0.5) * 0.02,
                (Math.random() - 0.5) * 0.02
            )
        };
        particles.push(particle);
        scene.add(particle);
    }
}

// 改变表情
function changeEmotion(emotion) {
    currentEmotion = emotion;
    
    // 移除现有表情
    const faceGroup = characterGroup.children.find(child => child instanceof THREE.Group);
    if (faceGroup) {
        characterGroup.remove(faceGroup);
    }
    
    // 创建新表情
    createNewExpression(emotion);
    
    // 添加表情变化动画
    anime({
        targets: characterGroup.children,
        scale: [1, 1.05, 1],
        duration: 600,
        easing: 'easeInOutQuad'
    });
}

// 创建新表情
function createNewExpression(emotion) {
    const faceGroup = new THREE.Group();
    faceGroup.position.y = 1.2;
    characterGroup.add(faceGroup);
    
    // 基础眼睛
    const eyeGeometry = new THREE.SphereGeometry(0.15, 16, 16);
    const eyeMaterial = new THREE.MeshPhongMaterial({
        color: 0x000000
    });
    
    let leftEyePos = { x: -0.25, y: 0.1, z: 0.7 };
    let rightEyePos = { x: 0.25, y: 0.1, z: 0.7 };
    
    // 根据表情调整眼睛
    switch (emotion) {
        case 'happy':
            // 正常眼睛
            break;
        case 'shy':
            // 半闭眼
            eyeGeometry.scale(1, 0.3, 1);
            break;
        case 'wink':
            // 左眼眨眼
            leftEyePos.y = 0.12;
            eyeGeometry.scale(1, 0.2, 1);
            break;
        case 'love':
            // 爱心眼
            eyeMaterial.color.setHex(0xff69b4);
            break;
    }
    
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(leftEyePos.x, leftEyePos.y, leftEyePos.z);
    faceGroup.add(leftEye);
    
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(rightEyePos.x, rightEyePos.y, rightEyePos.z);
    faceGroup.add(rightEye);
    
    // 眼睛高光
    const highlightGeometry = new THREE.SphereGeometry(0.05, 8, 8);
    const highlightMaterial = new THREE.MeshPhongMaterial({
        color: 0xffffff
    });
    
    const leftHighlight = new THREE.Mesh(highlightGeometry, highlightMaterial);
    leftHighlight.position.set(leftEyePos.x + 0.05, leftEyePos.y + 0.05, leftEyePos.z + 0.05);
    faceGroup.add(leftHighlight);
    
    const rightHighlight = new THREE.Mesh(highlightGeometry, highlightMaterial);
    rightHighlight.position.set(rightEyePos.x + 0.05, rightEyePos.y + 0.05, rightEyePos.z + 0.05);
    faceGroup.add(rightHighlight);
    
    // 嘴巴
    const mouthGeometry = new THREE.SphereGeometry(0.08, 16, 16);
    const mouthMaterial = new THREE.MeshPhongMaterial({
        color: 0xff69b4
    });
    const mouth = new THREE.Mesh(mouthGeometry, mouthMaterial);
    mouth.position.set(0, -0.15, 0.7);
    
    // 根据表情调整嘴巴
    switch (emotion) {
        case 'happy':
            mouth.scale.set(1.2, 0.6, 0.5);
            break;
        case 'shy':
            mouth.scale.set(0.8, 0.4, 0.5);
            break;
        case 'wink':
            mouth.scale.set(1, 0.5, 0.5);
            break;
        case 'love':
            mouth.scale.set(1.5, 0.8, 0.5);
            mouthMaterial.color.setHex(0xff1493);
            break;
    }
    
    faceGroup.add(mouth);
    
    // 腮红
    const blushGeometry = new THREE.SphereGeometry(0.1, 16, 16);
    const blushMaterial = new THREE.MeshPhongMaterial({
        color: emotion === 'love' ? 0xff1493 : 0xffb6c1,
        transparent: true,
        opacity: emotion === 'shy' ? 0.8 : 0.6
    });
    
    const leftBlush = new THREE.Mesh(blushGeometry, blushMaterial);
    leftBlush.position.set(-0.4, -0.05, 0.65);
    leftBlush.scale.set(1, 0.7, 0.3);
    faceGroup.add(leftBlush);
    
    const rightBlush = new THREE.Mesh(blushGeometry, blushMaterial);
    rightBlush.position.set(0.4, -0.05, 0.65);
    rightBlush.scale.set(1, 0.7, 0.3);
    faceGroup.add(rightBlush);
}

// 重置视角
function resetView() {
    anime({
        targets: camera.position,
        x: 0,
        y: 0,
        z: 5,
        duration: 1000,
        easing: 'easeInOutQuad'
    });
    
    anime({
        targets: controls.target,
        x: 0,
        y: 0,
        z: 0,
        duration: 1000,
        easing: 'easeInOutQuad'
    });
}

// 切换自动旋转
function toggleAutoRotate() {
    autoRotate = !autoRotate;
    controls.autoRotate = autoRotate;
    
    const button = event.target;
    button.textContent = autoRotate ? '停止旋转' : '自动旋转';
    button.style.background = autoRotate ? 
        'linear-gradient(45deg, #90EE90, #98FB98)' : 
        'linear-gradient(45deg, #FFB6C1, #FFC0CB, #E8B4B8)';
}

// 动画循环
function animate() {
    requestAnimationFrame(animate);
    
    // 更新控制器
    controls.update();
    
    // 更新粒子
    updateParticles();
    
    // 角色轻微摆动
    if (characterGroup) {
        characterGroup.rotation.y += 0.005;
        characterGroup.position.y = Math.sin(Date.now() * 0.001) * 0.05;
    }
    
    // 渲染场景
    renderer.render(scene, camera);
}

// 更新粒子
function updateParticles() {
    particles.forEach(particle => {
        particle.position.add(particle.userData.velocity);
        
        // 边界检查
        if (Math.abs(particle.position.x) > 5) {
            particle.userData.velocity.x *= -1;
        }
        if (Math.abs(particle.position.y) > 5) {
            particle.userData.velocity.y *= -1;
        }
        if (Math.abs(particle.position.z) > 5) {
            particle.userData.velocity.z *= -1;
        }
    });
}

// 窗口大小调整
function onWindowResize() {
    const container = document.getElementById('canvas-container');
    
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    
    renderer.setSize(container.clientWidth, container.clientHeight);
}

// 初始化
window.addEventListener('DOMContentLoaded', function() {
    setTimeout(init3DScene, 500); // 延迟初始化确保DOM加载完成
    window.addEventListener('resize', onWindowResize);
});

// 页面卸载时清理资源
window.addEventListener('beforeunload', function() {
    if (renderer) {
        renderer.dispose();
    }
});