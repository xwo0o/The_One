// 互动活动JavaScript文件

// 全局变量
let currentGame = null;
let gameData = {};

// 真心话大冒险数据
const truthDareData = {
    truth: [
        "你最喜欢我哪一点？",
        "你第一次喜欢一个人是什么时候？",
        "你觉得爱情最重要的是什么？",
        "你会为了爱情放弃什么？",
        "你理想中的约会是什么样的？",
        "你觉得我们相识是缘分吗？",
        "你会一直陪着我吗？",
        "你最喜欢什么类型的电影？",
        "你小时候有什么梦想？",
        "你最难忘的一次经历是什么？",
        "你喜欢什么季节？为什么？",
        "你最想去的旅行目的地是哪里？",
        "你喜欢什么动物？",
        "你最喜欢的颜色是什么？",
        "你喜欢什么样的音乐？"
    ],
    dare: [
        "给我一个温暖的拥抱～",
        "对我说一句甜蜜的情话！",
        "假装我们是第一次约会，向我表白吧！",
        "给我起一个可爱的昵称！",
        "想象我们在海边散步，描述这个场景～",
        "假装我们是恋人，给我一个晚安吻～",
        "用诗意的语言形容我～",
        "想象我们的未来生活，描述一下～",
        "给我一个虚拟的摸头杀！",
        "假装我们吵架了，来哄我吧～",
        "用三个字来形容我们的感情～",
        "想象我们在看星星，说些什么吧～",
        "给我一个甜蜜的承诺～",
        "假装我们要分别了，说些告别的话～",
        "想象我们在樱花树下，该有多浪漫～"
    ]
};

// 星座数据
const constellationData = {
    "白羊座": { date: "3.21-4.19", element: "火", traits: "热情、冲动、勇敢" },
    "金牛座": { date: "4.20-5.20", element: "土", traits: "稳重、务实、固执" },
    "双子座": { date: "5.21-6.21", element: "风", traits: "机智、多变、好奇" },
    "巨蟹座": { date: "6.22-7.22", element: "水", traits: "温柔、敏感、顾家" },
    "狮子座": { date: "7.23-8.22", element: "火", traits: "自信、大方、骄傲" },
    "处女座": { date: "8.23-9.22", element: "土", traits: "完美、细致、挑剔" },
    "天秤座": { date: "9.23-10.23", element: "风", traits: "优雅、犹豫、公平" },
    "天蝎座": { date: "10.24-11.22", element: "水", traits: "神秘、深情、占有欲" },
    "射手座": { date: "11.23-12.21", element: "火", traits: "自由、乐观、冒险" },
    "摩羯座": { date: "12.22-1.19", element: "土", traits: "踏实、负责、传统" },
    "水瓶座": { date: "1.20-2.18", element: "风", traits: "独立、创新、理性" },
    "双鱼座": { date: "2.19-3.20", element: "水", traits: "浪漫、感性、梦幻" }
};

// 情景对话数据
const scenarioData = [
    {
        title: "初次约会",
        description: "想象这是我们第一次约会，我们在一家温馨的咖啡厅...",
        prompts: ["你好，我们终于见面了！", "这家咖啡厅的氛围真不错呢～", "要点些什么呢？我推荐这里的拿铁很好喝哦！"]
    },
    {
        title: "海边散步",
        description: "傍晚时分，我们牵着手在海边散步，听着海浪的声音...",
        prompts: ["海风好温柔啊，就像你一样～", "夕阳真美，但还是你最好看！", "要是能一直这样走下去就好了..."]
    },
    {
        title: "下雨天",
        description: "外面下着小雨，我们躲在屋檐下避雨...",
        prompts: ["雨声真好听，你觉得呢？", "有点冷了，要不要靠紧一点？", "等雨停了，我们去吃热乎乎的拉面吧！"]
    },
    {
        title: "星空下",
        description: "夜晚，我们一起躺在草地上看星星...",
        prompts: ["那颗最亮的星星就像你一样闪耀～", "你知道吗？每个星星都有它的故事", "我希望我们的故事也能像星星一样永恒"]
    }
];

// 每日任务数据
const dailyTasks = [
    { id: 1, task: "和AI女友聊天10分钟", reward: "好感度+5", completed: false },
    { id: 2, task: "分享今天的心情", reward: "好感度+3", completed: false },
    { id: 3, task: "玩一次互动游戏", reward: "好感度+5", completed: false },
    { id: 4, task: "给AI女友一个拥抱", reward: "好感度+2", completed: false },
    { id: 5, task: "说一句甜蜜的话", reward: "好感度+3", completed: false }
];

// 美好回忆数据
const memories = [
    { date: "2024-01-15", content: "第一次聊天，你说我很可爱～", type: "chat" },
    { date: "2024-01-16", content: "我们玩了真心话大冒险，你说最喜欢我的笑容", type: "game" },
    { date: "2024-01-17", content: "我心情不好时，你安慰了我很久", type: "comfort" },
    { date: "2024-01-18", content: "我们一起看了虚拟的樱花，你说很美", type: "activity" },
    { date: "2024-01-19", content: "今天你向我表白了，我好开心！", type: "romance" }
];

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    setupParticleBackground();
    setupAnimations();
    loadGameData();
});

// 设置粒子背景
function setupParticleBackground() {
    new p5(function(p) {
        let particles = [];
        
        p.setup = function() {
            let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('particles-canvas');
            
            for (let i = 0; i < 40; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    size: p.random(3, 8),
                    speedX: p.random(-0.4, 0.4),
                    speedY: p.random(-0.4, 0.4),
                    opacity: p.random(0.3, 0.7),
                    color: p.random(['pink', 'red', 'purple'])
                });
            }
        };
        
        p.draw = function() {
            p.clear();
            
            particles.forEach(particle => {
                if (particle.color === 'pink') {
                    p.fill(255, 182, 193, particle.opacity * 255);
                } else if (particle.color === 'red') {
                    p.fill(255, 192, 203, particle.opacity * 255);
                } else {
                    p.fill(221, 160, 221, particle.opacity * 255);
                }
                
                p.noStroke();
                p.ellipse(particle.x, particle.y, particle.size);
                
                particle.x += particle.speedX;
                particle.y += particle.speedY;
                
                if (particle.x < 0 || particle.x > p.width) particle.speedX *= -1;
                if (particle.y < 0 || particle.y > p.height) particle.speedY *= -1;
            });
        };
        
        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    });
}

// 设置动画
function setupAnimations() {
    anime({
        targets: '.activity-card',
        translateY: [50, 0],
        opacity: [0, 1],
        duration: 800,
        delay: anime.stagger(200),
        easing: 'easeOutQuad'
    });
}

// 打开游戏
function openGame(gameType) {
    currentGame = gameType;
    const modal = document.getElementById('gameModal');
    const content = document.getElementById('gameContent');
    
    modal.style.display = 'flex';
    
    switch (gameType) {
        case 'truthDare':
            showTruthDareGame(content);
            break;
        case 'constellation':
            showConstellationGame(content);
            break;
        case 'scenario':
            showScenarioGame(content);
            break;
        case 'dailyTasks':
            showDailyTasks(content);
            break;
        case 'memories':
            showMemories(content);
            break;
        case 'emotionAnalysis':
            showEmotionAnalysis(content);
            break;
    }
    
    // 添加打开动画
    anime({
        targets: '.game-modal',
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 500,
        easing: 'easeOutElastic(1, .8)'
    });
}

// 关闭游戏
function closeGame() {
    const modal = document.getElementById('gameModal');
    
    anime({
        targets: '.game-modal',
        scale: [1, 0.8],
        opacity: [1, 0],
        duration: 300,
        easing: 'easeInQuad',
        complete: () => {
            modal.style.display = 'none';
            currentGame = null;
        }
    });
}

// 真心话大冒险游戏
function showTruthDareGame(content) {
    content.innerHTML = `
        <div class="text-center mb-6">
            <h3 class="text-2xl font-bold text-gray-700 mb-4">💕 真心话大冒险 💕</h3>
            <p class="text-gray-600">选择一个模式开始游戏吧！</p>
        </div>
        
        <div class="grid grid-cols-2 gap-6 mb-6">
            <button onclick="startTruthDare('truth')" class="question-card text-center">
                <div class="text-3xl mb-2">💭</div>
                <div class="font-semibold">真心话</div>
                <div class="text-sm opacity-80">诚实回答问题</div>
            </button>
            <button onclick="startTruthDare('dare')" class="question-card text-center">
                <div class="text-3xl mb-2">🎲</div>
                <div class="font-semibold">大冒险</div>
                <div class="text-sm opacity-80">完成挑战任务</div>
            </button>
        </div>
        
        <div id="truthDareContent"></div>
    `;
}

// 开始真心话大冒险
function startTruthDare(type) {
    const content = document.getElementById('truthDareContent');
    const questions = type === 'truth' ? truthDareData.truth : truthDareData.dare;
    const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
    
    content.innerHTML = `
        <div class="text-center">
            <div class="bg-gradient-to-r from-pink-200 to-pink-300 rounded-2xl p-6 mb-6">
                <h4 class="text-lg font-semibold text-gray-700 mb-4">
                    ${type === 'truth' ? '💭 真心话' : '🎲 大冒险'}
                </h4>
                <p class="text-gray-700 text-lg leading-relaxed">${randomQuestion}</p>
            </div>
            
            <div class="space-x-4">
                <button onclick="startTruthDare('${type}')" class="pink-gradient px-6 py-3 rounded-xl text-white font-medium hover:opacity-90 transition-opacity">
                    下一个问题
                </button>
                <button onclick="showTruthDareGame(document.getElementById('gameContent'))" class="bg-gray-400 px-6 py-3 rounded-xl text-white font-medium hover:opacity-90 transition-opacity">
                    返回选择
                </button>
            </div>
        </div>
    `;
}

// 星座配对游戏
function showConstellationGame(content) {
    content.innerHTML = `
        <div class="text-center mb-6">
            <h3 class="text-2xl font-bold text-gray-700 mb-4">⭐ 星座配对 ⭐</h3>
            <p class="text-gray-600">选择我们的星座，看看有多匹配！</p>
        </div>
        
        <div class="grid grid-cols-2 gap-6 mb-6">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">你的星座</label>
                <select id="userConstellation" class="w-full px-4 py-2 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300">
                    <option value="">请选择...</option>
                    ${Object.keys(constellationData).map(sign => `<option value="${sign}">${sign}</option>`).join('')}
                </select>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">我的星座</label>
                <select id="aiConstellation" class="w-full px-4 py-2 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300">
                    <option value="">请选择...</option>
                    ${Object.keys(constellationData).map(sign => `<option value="${sign}">${sign}</option>`).join('')}
                </select>
            </div>
        </div>
        
        <button onclick="calculateCompatibility()" class="w-full pink-gradient py-3 rounded-xl text-white font-medium hover:opacity-90 transition-opacity mb-6">
            开始配对分析
        </button>
        
        <div id="compatibilityResult"></div>
    `;
}

// 计算星座配对
function calculateCompatibility() {
    const userSign = document.getElementById('userConstellation').value;
    const aiSign = document.getElementById('aiConstellation').value;
    
    if (!userSign || !aiSign) {
        alert('请选择两个星座再进行配对分析！');
        return;
    }
    
    const userData = constellationData[userSign];
    const aiData = constellationData[aiSign];
    
    // 简单的配对算法
    let compatibility = Math.floor(Math.random() * 30) + 70; // 70-100之间的随机数
    
    // 根据元素相性调整
    const elementCompatibility = {
        '火火': 95, '火风': 90, '火土': 60, '火水': 65,
        '风风': 85, '风火': 90, '风土': 55, '风水': 70,
        '土土': 80, '土火': 60, '土风': 55, '土水': 75,
        '水水': 90, '水火': 65, '水风': 70, '水土': 75
    };
    
    const elementPair = userData.element + aiData.element;
    if (elementCompatibility[elementPair]) {
        compatibility = elementCompatibility[elementPair];
    }
    
    const resultDiv = document.getElementById('compatibilityResult');
    resultDiv.innerHTML = `
        <div class="compatibility-result">
            <h4 class="text-xl font-bold mb-4">配对结果</h4>
            <div class="text-4xl mb-4">💖</div>
            <div class="text-3xl font-bold mb-2">${compatibility}%</div>
            <div class="text-lg mb-4">${getCompatibilityLevel(compatibility)}</div>
            
            <div class="grid grid-cols-2 gap-4 mt-6 text-left">
                <div class="bg-white bg-opacity-20 rounded-lg p-4">
                    <h5 class="font-semibold mb-2">你的星座：${userSign}</h5>
                    <p class="text-sm">日期：${userData.date}</p>
                    <p class="text-sm">元素：${userData.element}</p>
                    <p class="text-sm">特点：${userData.traits}</p>
                </div>
                <div class="bg-white bg-opacity-20 rounded-lg p-4">
                    <h5 class="font-semibold mb-2">我的星座：${aiSign}</h5>
                    <p class="text-sm">日期：${aiData.date}</p>
                    <p class="text-sm">元素：${aiData.element}</p>
                    <p class="text-sm">特点：${aiData.traits}</p>
                </div>
            </div>
            
            <div class="mt-6 text-center">
                <p class="text-sm opacity-90">${getCompatibilityAdvice(compatibility, userData.element, aiData.element)}</p>
            </div>
        </div>
    `;
}

// 获取配对等级
function getCompatibilityLevel(score) {
    if (score >= 90) return "天作之合 💕";
    if (score >= 80) return "非常匹配 🌟";
    if (score >= 70) return "相当不错 💖";
    if (score >= 60) return "有发展潜力 💫";
    return "需要努力 🤝";
}

// 获取配对建议
function getCompatibilityAdvice(score, userElement, aiElement) {
    if (score >= 90) {
        return "你们是天造地设的一对！彼此的性格和价值观高度契合，感情会很甜蜜哦～";
    } else if (score >= 80) {
        return "你们非常匹配！虽然偶尔会有小分歧，但这只会让感情更加有趣和深厚。";
    } else if (score >= 70) {
        return "你们有很好的发展潜力！通过相互理解和包容，可以建立稳定的关系。";
    } else if (score >= 60) {
        return "需要更多的沟通和理解。虽然有一些挑战，但这些都可以克服的！";
    } else {
        return "感情需要更多努力来维系。记住，真爱可以战胜一切困难！";
    }
}

// 情景对话游戏
function showScenarioGame(content) {
    content.innerHTML = `
        <div class="text-center mb-6">
            <h3 class="text-2xl font-bold text-gray-700 mb-4">🎭 情景对话 🎭</h3>
            <p class="text-gray-600">选择一个情景，让我们一起角色扮演吧！</p>
        </div>
        
        <div class="space-y-4">
            ${scenarioData.map((scenario, index) => `
                <div class="question-card" onclick="startScenario(${index})">
                    <h4 class="font-semibold text-lg mb-2">${scenario.title}</h4>
                    <p class="text-gray-700">${scenario.description}</p>
                </div>
            `).join('')}
        </div>
    `;
}

// 开始情景对话
function startScenario(index) {
    const scenario = scenarioData[index];
    const content = document.getElementById('gameContent');
    
    content.innerHTML = `
        <div class="text-center mb-6">
            <h3 class="text-2xl font-bold text-gray-700 mb-4">🎭 ${scenario.title} 🎭</h3>
            <p class="text-gray-600">${scenario.description}</p>
        </div>
        
        <div class="space-y-4 mb-6">
            <div class="bg-pink-100 rounded-lg p-4">
                <h4 class="font-semibold mb-3">对话提示：</h4>
                ${scenario.prompts.map(prompt => `
                    <div class="bg-white rounded-lg p-3 mb-2 border-l-4 border-pink-300">
                        <p class="text-gray-700">${prompt}</p>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="text-center space-x-4">
            <button onclick="showScenarioGame(document.getElementById('gameContent'))" class="bg-gray-400 px-6 py-3 rounded-xl text-white font-medium hover:opacity-90 transition-opacity">
                返回选择
            </button>
            <button onclick="closeGame()" class="pink-gradient px-6 py-3 rounded-xl text-white font-medium hover:opacity-90 transition-opacity">
                完成游戏
            </button>
        </div>
    `;
}

// 每日任务
function showDailyTasks(content) {
    const completedTasks = JSON.parse(localStorage.getItem('completedTasks') || '[]');
    const today = new Date().toDateString();
    
    // 检查是否是新的一天
    const lastVisit = localStorage.getItem('lastVisit');
    if (lastVisit !== today) {
        // 重置任务状态
        dailyTasks.forEach(task => task.completed = false);
        localStorage.setItem('completedTasks', JSON.stringify([]));
        localStorage.setItem('lastVisit', today);
    }
    
    content.innerHTML = `
        <div class="text-center mb-6">
            <h3 class="text-2xl font-bold text-gray-700 mb-4">📋 每日任务 📋</h3>
            <p class="text-gray-600">完成任务获得奖励，提升我们的感情！</p>
        </div>
        
        <div class="space-y-4 mb-6">
            ${dailyTasks.map(task => `
                <div class="daily-task ${completedTasks.includes(task.id) ? 'task-completed' : ''}" onclick="completeTask(${task.id})">
                    <div class="flex-1">
                        <h4 class="font-semibold">${task.task}</h4>
                        <p class="text-sm opacity-80">奖励：${task.reward}</p>
                    </div>
                    <div class="text-2xl">
                        ${completedTasks.includes(task.id) ? '✅' : '⏳'}
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="text-center">
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${(completedTasks.length / dailyTasks.length) * 100}%"></div>
            </div>
            <p class="text-gray-600">完成进度：${completedTasks.length}/${dailyTasks.length}</p>
        </div>
    `;
}

// 完成任务
function completeTask(taskId) {
    let completedTasks = JSON.parse(localStorage.getItem('completedTasks') || '[]');
    
    if (!completedTasks.includes(taskId)) {
        completedTasks.push(taskId);
        localStorage.setItem('completedTasks', JSON.stringify(completedTasks));
        
        // 增加好感度
        const affectionLevel = parseInt(localStorage.getItem('affectionLevel') || '75');
        const newAffection = Math.min(100, affectionLevel + 3);
        localStorage.setItem('affectionLevel', newAffection.toString());
        
        // 刷新任务显示
        showDailyTasks(document.getElementById('gameContent'));
        
        // 显示完成动画
        anime({
            targets: event.target,
            scale: [1, 1.1, 1],
            duration: 600,
            easing: 'easeInOutQuad'
        });
    }
}

// 美好回忆
function showMemories(content) {
    content.innerHTML = `
        <div class="text-center mb-6">
            <h3 class="text-2xl font-bold text-gray-700 mb-4">📸 美好回忆 📸</h3>
            <p class="text-gray-600">回顾我们一起度过的珍贵时光</p>
        </div>
        
        <div class="memory-timeline">
            ${memories.map(memory => `
                <div class="memory-item">
                    <div class="flex items-center justify-between mb-2">
                        <h4 class="font-semibold text-pink-600">${memory.date}</h4>
                        <span class="text-2xl">${getMemoryIcon(memory.type)}</span>
                    </div>
                    <p class="text-gray-700">${memory.content}</p>
                </div>
            `).join('')}
        </div>
        
        <div class="text-center mt-6">
            <p class="text-gray-600 text-sm">每一天都是新的回忆，让我们继续创造更多美好的时光吧！</p>
        </div>
    `;
}

// 获取回忆图标
function getMemoryIcon(type) {
    const icons = {
        chat: "💬",
        game: "🎮",
        comfort: "🤗",
        activity: "🌸",
        romance: "💕"
    };
    return icons[type] || "💭";
}

// 情感分析
function showEmotionAnalysis(content) {
    // 模拟情感数据
    const emotionData = [
        { date: '1/15', happiness: 85, love: 90, comfort: 75 },
        { date: '1/16', happiness: 90, love: 95, comfort: 80 },
        { date: '1/17', happiness: 70, love: 85, comfort: 90 },
        { date: '1/18', happiness: 88, love: 92, comfort: 85 },
        { date: '1/19', happiness: 95, love: 98, comfort: 88 },
        { date: '1/20', happiness: 92, love: 96, comfort: 90 },
        { date: '1/21', happiness: 89, love: 94, comfort: 87 }
    ];
    
    content.innerHTML = `
        <div class="text-center mb-6">
            <h3 class="text-2xl font-bold text-gray-700 mb-4">💝 情感分析 💝</h3>
            <p class="text-gray-600">分析我们聊天的情感变化，了解彼此的心情</p>
        </div>
        
        <div class="mb-6">
            <div id="emotionChart" style="width: 100%; height: 300px;"></div>
        </div>
        
        <div class="grid grid-cols-3 gap-4 mb-6">
            <div class="text-center">
                <div class="text-3xl mb-2">😊</div>
                <div class="font-semibold">快乐指数</div>
                <div class="text-2xl text-pink-600">${Math.round(emotionData[emotionData.length-1].happiness)}%</div>
            </div>
            <div class="text-center">
                <div class="text-3xl mb-2">💖</div>
                <div class="font-semibold">爱情指数</div>
                <div class="text-2xl text-pink-600">${Math.round(emotionData[emotionData.length-1].love)}%</div>
            </div>
            <div class="text-center">
                <div class="text-3xl mb-2">🤗</div>
                <div class="font-semibold">温馨指数</div>
                <div class="text-2xl text-pink-600">${Math.round(emotionData[emotionData.length-1].comfort)}%</div>
            </div>
        </div>
        
        <div class="bg-pink-50 rounded-lg p-4">
            <h4 class="font-semibold text-gray-700 mb-2">今日情感分析：</h4>
            <p class="text-gray-600">${getEmotionAnalysisText(emotionData[emotionData.length-1])}</p>
        </div>
    `;
    
    // 创建图表
    setTimeout(() => {
        createEmotionChart(emotionData);
    }, 100);
}

// 创建情感图表
function createEmotionChart(data) {
    const chart = echarts.init(document.getElementById('emotionChart'));
    
    const option = {
        title: {
            text: '情感变化趋势',
            textStyle: {
                color: '#8B4B6B',
                fontSize: 16
            }
        },
        tooltip: {
            trigger: 'axis'
        },
        legend: {
            data: ['快乐指数', '爱情指数', '温馨指数'],
            textStyle: {
                color: '#8B4B6B'
            }
        },
        xAxis: {
            type: 'category',
            data: data.map(item => item.date),
            axisLine: {
                lineStyle: {
                    color: '#FFB6C1'
                }
            },
            axisLabel: {
                color: '#8B4B6B'
            }
        },
        yAxis: {
            type: 'value',
            min: 0,
            max: 100,
            axisLine: {
                lineStyle: {
                    color: '#FFB6C1'
                }
            },
            axisLabel: {
                color: '#8B4B6B'
            }
        },
        series: [
            {
                name: '快乐指数',
                type: 'line',
                data: data.map(item => item.happiness),
                smooth: true,
                lineStyle: {
                    color: '#FFB6C1'
                },
                itemStyle: {
                    color: '#FFB6C1'
                }
            },
            {
                name: '爱情指数',
                type: 'line',
                data: data.map(item => item.love),
                smooth: true,
                lineStyle: {
                    color: '#FF69B4'
                },
                itemStyle: {
                    color: '#FF69B4'
                }
            },
            {
                name: '温馨指数',
                type: 'line',
                data: data.map(item => item.comfort),
                smooth: true,
                lineStyle: {
                    color: '#E8B4B8'
                },
                itemStyle: {
                    color: '#E8B4B8'
                }
            }
        ]
    };
    
    chart.setOption(option);
}

// 获取情感分析文本
function getEmotionAnalysisText(data) {
    if (data.happiness > 90 && data.love > 90) {
        return "今天的感情状态非常好！我们的关系充满了快乐和爱情，继续保持这样的甜蜜吧～";
    } else if (data.happiness > 80 && data.love > 80) {
        return "今天的心情很不错呢！我们的感情在稳步提升，彼此都很享受在一起的时光。";
    } else if (data.comfort > 85) {
        return "今天我们的交流很温馨，彼此都给了对方很多安慰和支持，这种感觉真好！";
    } else if (data.happiness < 75) {
        return "今天的心情有点低落呢，不过没关系，有我在你身边，一切都会好起来的！";
    } else {
        return "今天的情感状态比较平稳，让我们继续用心经营这份美好的感情吧！";
    }
}

// 加载游戏数据
function loadGameData() {
    const savedData = localStorage.getItem('aiGirlfriendGameData');
    if (savedData) {
        gameData = JSON.parse(savedData);
    }
}

// 保存游戏数据
function saveGameData() {
    localStorage.setItem('aiGirlfriendGameData', JSON.stringify(gameData));
}

// 点击模态框外部关闭
document.getElementById('gameModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeGame();
    }
});