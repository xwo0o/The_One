// AI女友应用主要JavaScript文件

// 全局变量
let affectionLevel = 75;
let currentEmotion = 'happy';
let chatHistory = [];
let isTyping = false;

//获取主形象
const characterImage = document.getElementById('characterImage');
// 保存原始图片路径
const originalSrc = characterImage.src;

// 情感状态配置
const emotions = {
    happy: { emoji: '😊', status: '今天心情很好呢～' },
    excited: { emoji: '🥰', status: '太开心了！和你在一起真快乐！' },
    shy: { emoji: '😳', status: '哎呀，被你说的有点害羞呢...' },
    sad: { emoji: '😢', status: '今天有点难过，想要你的安慰...' },
    angry: { emoji: '😠', status: '哼！不理你了！（其实还是很在乎你的）' },
    surprised: { emoji: '😲', status: '哇！真的吗？好惊讶！' },
    loving: { emoji: '😍', status: '我最爱你了！永远都爱着你～' }
};

// AI回复数据库
const aiResponses = {
    greeting: [
        '你好呀！今天也要开开心心的哦～',
        '嗨！见到你真开心！',
        '欢迎回来！我一直在等你呢～',
        '今天过得怎么样？想和我分享吗？'
    ],
    compliment: [
        '哎呀，被你说的有点害羞呢～不过我很开心！',
        '真的吗？你觉得我可爱呀？',
        '谢谢你！你才是最可爱的！',
        '听到你这么说，我的心都要融化了～'
    ],
    affection: [
        '我也好想你！每一分每一秒都在想着你～',
        '真的吗？听到你这么说，我好开心！',
        '抱抱你～永远不分开好不好？',
        '你是我最重要的人，我爱你！'
    ],
    joke: [
        '为什么数学书很难过？因为它有太多的问题！😄',
        '你知道为什么月亮不饿吗？因为它已经满月了！',
        '小明为什么不吃书？因为老师说知识要消化！',
        '为什么时间不会停留？因为它总是在奔跑！'
    ],
    story: [
        '从前有一个小公主，她遇到了一个帅气的王子...',
        '在遥远的地方，有一座粉色的城堡...',
        '有一个关于星星和月亮的美丽传说...',
        '在梦幻的森林里，住着一位善良的精灵...'
    ],
    daily: [
        '今天天气真好呢，想不想出去走走？',
        '我刚刚在看一本很有趣的书，想和你分享～',
        '今天学了做蛋糕，下次做给你吃好不好？',
        '我在听一首很好听的歌，推荐给你！'
    ]
};

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupParticleBackground();
    setupCharacterAnimations();
    loadUserData();
});

// 初始化应用
function initializeApp() {
    updateAffectionDisplay();
    updateEmotionDisplay();
    
    // 添加欢迎动画
    anime({
        targets: '.character-image',
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 1000,
        easing: 'easeOutElastic(1, .8)'
    });
    
    // 添加入场动画
    anime({
        targets: '.glass-effect',
        translateY: [50, 0],
        opacity: [0, 1],
        duration: 800,
        delay: anime.stagger(200),
        easing: 'easeOutQuad'
    });
}

// 设置粒子背景
function setupParticleBackground() {
    new p5(function(p) {
        let particles = [];
        
        p.setup = function() {
            let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('particles-canvas');
            
            // 创建粒子
            for (let i = 0; i < 50; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    size: p.random(2, 6),
                    speedX: p.random(-0.5, 0.5),
                    speedY: p.random(-0.5, 0.5),
                    opacity: p.random(0.3, 0.8)
                });
            }
        };
        
        p.draw = function() {
            p.clear();
            
            // 绘制粒子
            particles.forEach(particle => {
                p.fill(255, 182, 193, particle.opacity * 255);
                p.noStroke();
                p.ellipse(particle.x, particle.y, particle.size);
                
                // 更新位置
                particle.x += particle.speedX;
                particle.y += particle.speedY;
                
                // 边界检查
                if (particle.x < 0 || particle.x > p.width) particle.speedX *= -1;
                if (particle.y < 0 || particle.y > p.height) particle.speedY *= -1;
            });
        };
        
        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    });
}

// 设置角色动画
// function setupCharacterAnimations() {
//     //获取事件
//     const characterImage = document.getElementById('characterImage');
    
//     // 眨眼动画
//     // setInterval(() => {
//     //     if (Math.random() < 0.3) {
//     //         anime({
//     //             targets: characterImage,
//     //             scale: [1, 1.02, 1],
//     //             duration: 300,
//     //             easing: 'easeInOutQuad'
//     //         });
//     //     }
//     // }, 3000);
    
//     // 点击角色互动

//     let clickCount = 0;
//     characterImage.addEventListener('click', function(event) {
//         if (event.detail > 1) return;
        
//         clickCount++;
        
//         const reactions = [
//             '哎呀，你点到我啦～',
//             '嘻嘻，好痒呀！',
//             '别闹啦，我在认真听你说话呢！',
//             '你这个小调皮～'
//         ];
        
//         const randomReaction = reactions[Math.floor(Math.random() * reactions.length)];
//         addAIMessage(randomReaction);
        
//         // 点击动画
//         anime({
//             targets: characterImage,
//             scale: [1, 1.1, 1],
//             rotate: [0, 5, -5, 0],
//             duration: 600,
//             easing: 'easeInOutQuad'
//         });
        
//         increaseAffection(2);
//     });
// }
    
function SetcharacterImage(str){
        characterImage.src = str; // 假设文件在同目录下

            // 添加轻微抖动动画
            anime({
                targets: characterImage,
                scale: [1, 1.15, 1],
                rotate: [0, 10, -10, 0],
                duration: 800,
                easing: 'easeInOutQuad'
            });

            // 1秒后恢复原图
            setTimeout(() => {
                characterImage.src = originalSrc;
                
            }, 1000);
}

function setupCharacterAnimations() {
 
    let clickCount = 0;

    characterImage.addEventListener('click', function(event) {
        if (event.detail > 1) return; // 防止双击或快速连续点击重复触发

        clickCount++;
        
        // 普通点击反应（前2次）
        if (clickCount < 3) {
            const reactions = [
                '哎呀，你点到我啦～',
                '嘻嘻，好痒呀！',
                '别闹啦，我在认真听你说话呢！',
                '你这个小调皮～'
            ];
            const randomReaction = reactions[Math.floor(Math.random() * reactions.length)];
            addAIMessage(randomReaction);

            anime({
                targets: characterImage,
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
                duration: 600,
                easing: 'easeInOutQuad'
            });

            increaseAffection(2);
        } 
        // 第3次点击：触发换图
        else if (clickCount === 3) {
            // 更换为 fa_nu.png
            SetcharacterImage('fa_nu.png');

            // 发送提示消息
            addAIMessage(' 哼~~我生气了，很难哄的那种！');
            clickCount = 0; // 重置计数器
            // 增加好感度
            increaseAffection(-8);
        }
    });
}

// 发送消息
function sendMessage() {
    const input = document.getElementById('messageInput');
    const message = input.value.trim();
    
    if (message === '' || isTyping) return;
    
    // 添加用户消息
    addUserMessage(message);
    input.value = '';
    
    // 显示正在输入
    showTypingIndicator();
    
    // 生成AI回复
    setTimeout(() => {
        generateAIResponse(message);
    }, 1000 + Math.random() * 1000);
}

// 处理回车键发送
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// 添加用户消息
function addUserMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chat-bubble user-message';
    messageDiv.innerHTML = `<p>${message}</p>`;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // 添加消息动画
    anime({
        targets: messageDiv,
        translateX: [100, 0],
        opacity: [0, 1],
        duration: 500,
        easing: 'easeOutQuad'
    });
    
    chatHistory.push({ type: 'user', content: message });
}

// 添加AI消息
function addAIMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chat-bubble ai-message';
    messageDiv.innerHTML = `<p>${message}</p>`;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // 添加消息动画
    anime({
        targets: messageDiv,
        translateX: [-100, 0],
        opacity: [0, 1],
        duration: 500,
        easing: 'easeOutQuad'
    });
    
    chatHistory.push({ type: 'ai', content: message });
}

// 显示正在输入指示器
function showTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    indicator.style.display = 'block';
    isTyping = true;
    
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 隐藏正在输入指示器
function hideTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    indicator.style.display = 'none';
    isTyping = false;
}

// 生成AI回复
function generateAIResponse(userMessage) {
    hideTypingIndicator();
    
    const lowerMessage = userMessage.toLowerCase();
    let response = '';
    
    // 关键词匹配生成回复
    if (lowerMessage.includes('你好') || lowerMessage.includes('嗨') || lowerMessage.includes('hello')) {
        response = getRandomResponse(aiResponses.greeting);
        updateEmotion('happy');
    } else if (lowerMessage.includes('可爱') || lowerMessage.includes('漂亮') || lowerMessage.includes('美丽')) {
        response = getRandomResponse(aiResponses.compliment);
        updateEmotion('shy');
        increaseAffection(3);
    } else if (lowerMessage.includes('想你') || lowerMessage.includes('喜欢') || lowerMessage.includes('爱')) {
        response = getRandomResponse(aiResponses.affection);
        updateEmotion('loving');
        increaseAffection(5);
    } else if (lowerMessage.includes('笑话') || lowerMessage.includes('搞笑') || lowerMessage.includes('幽默')) {
        response = getRandomResponse(aiResponses.joke);
        updateEmotion('excited');
    } else if (lowerMessage.includes('故事') || lowerMessage.includes('童话') || lowerMessage.includes('传说')) {
        response = getRandomResponse(aiResponses.story);
        updateEmotion('happy');
    } else if (lowerMessage.includes('今天') || lowerMessage.includes('天气') || lowerMessage.includes('怎么样')) {
        response = getRandomResponse(aiResponses.daily);
        updateEmotion('happy');
    } else {
        // 默认回复
        const defaultResponses = [
            '嗯嗯，我在听呢～继续说下去吧！',
            '真的吗？我对这个话题很感兴趣！',
            '你的想法很有意思，我想了解更多～',
            '和你聊天真的很开心！',
            '我觉得你说得很有道理呢！'
        ];
        response = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
        updateEmotion('happy');
    }
    
    addAIMessage(response);
}

// 获取随机回复
function getRandomResponse(responseArray) {
    return responseArray[Math.floor(Math.random() * responseArray.length)];
}

// 快捷回复功能
function sendQuickReply(message) {
    addUserMessage(message);
    showTypingIndicator();
    
    setTimeout(() => {
        generateAIResponse(message);
    }, 1000);
}

// 快捷互动功能
function sendQuickAction(action) {
    let message = '';
    let affectionIncrease = 0;
    
    switch (action) {
        case 'hug':
            message = '抱抱你～感觉好温暖！';
            affectionIncrease = 5;
            updateEmotion('loving');
             SetcharacterImage('./图集/拥抱.png');
            break;
        case 'compliment':
            message = '你才是世界上最棒的人呢！';
            affectionIncrease = 3;
            updateEmotion('happy');
            SetcharacterImage('./图集/棒棒.png');
            break;
        case 'gift':
            message = '哇！这是给我的礼物吗？我好喜欢！谢谢你！';
            affectionIncrease = 8;
            updateEmotion('excited');
            SetcharacterImage('./图集/爱心.png');
            break;
        case 'joke':
            message = getRandomResponse(aiResponses.joke);
            affectionIncrease = 2;
            updateEmotion('excited');
            SetcharacterImage('./图集/吐舌头.png')
            break;
    }
    
    addAIMessage(message);
    increaseAffection(affectionIncrease);
    
    // 添加互动动画
    const characterImage = document.getElementById('characterImage');
    anime({
        targets: characterImage,
        scale: [1, 1.1, 1],
        rotate: [0, 10, -10, 0],
        duration: 800,
        easing: 'easeInOutQuad'
    });
}

// 更新情感状态
function updateEmotion(emotion) {
    currentEmotion = emotion;
    updateEmotionDisplay();
}

// 更新情感显示
function updateEmotionDisplay() {
    const emotionData = emotions[currentEmotion];
    document.getElementById('currentEmotion').textContent = emotionData.emoji;
    document.getElementById('currentStatus').textContent = emotionData.status;
}

// 增加好感度
function increaseAffection(amount) {
    affectionLevel = Math.min(100, affectionLevel + amount);
    updateAffectionDisplay();
    saveUserData();
}

// 更新好感度显示
function updateAffectionDisplay() {
    document.getElementById('affectionLevel').textContent = `${affectionLevel}%`;
    document.getElementById('affectionBar').style.width = `${affectionLevel}%`;
}

// 保存用户数据
function saveUserData() {
    const userData = {
        affectionLevel: affectionLevel,
        currentEmotion: currentEmotion,
        chatHistory: chatHistory.slice(-20) // 只保存最近20条消息
    };
    localStorage.setItem('aiGirlfriendData', JSON.stringify(userData));
}

// 加载用户数据
function loadUserData() {
    const savedData = localStorage.getItem('aiGirlfriendData');
    if (savedData) {
        const userData = JSON.parse(savedData);
        affectionLevel = userData.affectionLevel || 75;
        currentEmotion = userData.currentEmotion || 'happy';
        chatHistory = userData.chatHistory || [];
        
        updateAffectionDisplay();
        updateEmotionDisplay();
    }
}

// 定期更新状态
setInterval(() => {
    const statuses = [
        '今天天气真好呢～想和我聊聊天吗？',
        '我刚刚在想，有你真好！',
        '在等你回来，有点寂寞呢...',
        '今天也要加油哦！我会一直支持你的！',
        '突然好想你，你在想我吗？'
    ];
    
    if (Math.random() < 0.1) { // 10%概率更新状态
        document.getElementById('currentStatus').textContent = statuses[Math.floor(Math.random() * statuses.length)];
    }
}, 30000); // 每30秒检查一次

// 页面卸载时保存数据
window.addEventListener('beforeunload', function() {
    saveUserData();
});