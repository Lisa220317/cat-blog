// 貓咪資料 - 你可以在這裡修改、新增、刪除自家的毛孩 ♡
const cats = [
    {
        id: 1,
        name: "麻糬",
        breed: "美國短毛貓",
        emoji: "🐱",
        bgColor: "#FFE4EC",
        tags: ["撒嬌鬼", "貪吃", "怕生"],
        age: "3 歲",
        gender: "男生",
        weight: "5.2 kg",
        favorite: "雞肉罐罐",
        story: "麻糬是從幼貓時期就跟著我們的小寶貝，雖然剛開始有點怕生，但熟了之後超級黏人！最喜歡在主人腿上呼呼大睡，聽到開罐頭的聲音就會以光速衝過來 ♡"
    },
    {
        id: 2,
        name: "豆花",
        breed: "三花虎斑",
        emoji: "😸",
        bgColor: "#FFF0E0",
        tags: ["女王", "傲嬌", "聰明"],
        age: "5 歲",
        gender: "女生",
        weight: "4.0 kg",
        favorite: "曬太陽",
        story: "家裡的女王陛下，從幼貓時期就展現出強烈的個性。雖然平常很冷淡，但偶爾會默默靠過來蹭你一下，那一瞬間真的覺得整個世界都被治癒了！"
    },
    {
        id: 3,
        name: "奶蓋",
        breed: "英國短毛貓",
        emoji: "🐈",
        bgColor: "#E8F0FF",
        tags: ["呆萌", "愛玩", "圓滾滾"],
        age: "1 歲",
        gender: "男生",
        weight: "3.8 kg",
        favorite: "逗貓棒",
        story: "家中最年輕的毛孩，每天都精力充沛地到處跑跳。圓圓的臉跟短短的腿，是家裡的開心果！最愛跟其他貓咪玩耍，常常把家裡搞得一團亂 (但還是好可愛)"
    }
];

// 渲染貓咪卡片
function renderCats() {
    const grid = document.getElementById('catGrid');
    grid.innerHTML = cats.map(cat => `
        <div class="cat-card" onclick="openModal(${cat.id})">
            <div class="cat-card-image" style="background-color: ${cat.bgColor}">
                ${cat.emoji}
            </div>
            <div class="cat-card-info">
                <h3 class="cat-card-name">${cat.name}</h3>
                <p class="cat-card-breed">${cat.breed}</p>
                <div class="cat-card-tags">
                    ${cat.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// 開啟貓咪詳細資訊
function openModal(catId) {
    const cat = cats.find(c => c.id === catId);
    if (!cat) return;

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div class="modal-cat-image" style="background-color: ${cat.bgColor}">
            ${cat.emoji}
        </div>
        <h2 class="modal-cat-name">${cat.name}</h2>
        <p class="modal-cat-breed">${cat.breed}</p>

        <div class="modal-info-grid">
            <div class="info-item">
                <div class="info-label">年齡</div>
                <div class="info-value">${cat.age}</div>
            </div>
            <div class="info-item">
                <div class="info-label">性別</div>
                <div class="info-value">${cat.gender}</div>
            </div>
            <div class="info-item">
                <div class="info-label">體重</div>
                <div class="info-value">${cat.weight}</div>
            </div>
            <div class="info-item">
                <div class="info-label">最愛</div>
                <div class="info-value">${cat.favorite}</div>
            </div>
        </div>

        <div class="modal-story">
            <p class="modal-story-title">♡ 小故事</p>
            <p>${cat.story}</p>
        </div>
    `;

    document.getElementById('catModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// 關閉彈窗
function closeModal() {
    document.getElementById('catModal').classList.remove('active');
    document.body.style.overflow = '';
}

// ESC 鍵關閉彈窗
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// 導覽連結點擊狀態
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        e.target.classList.add('active');
    });
});

// 初始化
renderCats();
