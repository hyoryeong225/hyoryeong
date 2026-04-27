// --- 네비게이션 로직 ---
const navButtons = document.querySelectorAll('.nav-btn');
const pageSections = document.querySelectorAll('.page-section');

navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // 모든 버튼과 섹션 비활성화
        navButtons.forEach(b => b.classList.remove('active'));
        pageSections.forEach(s => {
            s.classList.remove('active');
            s.classList.add('hidden');
        });

        // 클릭된 버튼과 해당 섹션 활성화
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-target');
        const targetSection = document.getElementById(targetId);
        targetSection.classList.remove('hidden');
        targetSection.classList.add('active');
    });
});

// --- 스토리 로직 ---
const stories = {
    kongji: {
        title: "콩쥐팥쥐",
        text: `옛날 옛적에, 마음씨 착한 콩쥐가 살았어요. 
하지만 새어머니와 팥쥐는 콩쥐를 미워해서 매일 힘든 일만 시켰답니다.

어느 날, 마을에 큰 잔치가 열렸어요. 새어머니와 팥쥐는 콩쥐에게 밑 빠진 독에 물 채우기, 벼 찧기 등 엄청난 일을 시키고 잔치에 가버렸어요.

슬퍼서 울고 있는 콩쥐 앞에 두꺼비와 참새 떼, 그리고 검은 소가 나타나 콩쥐를 도와주었어요! 
하늘에서 내려온 선녀님은 콩쥐에게 예쁜 옷과 꽃신을 주었죠.

잔치에 가던 콩쥐는 냇물을 건너다 꽃신 한 짝을 잃어버렸고, 지나가던 원님(감사)이 그 꽃신을 줍게 되었어요.
원님은 신발의 주인을 찾았고, 결국 착한 콩쥐를 만나 행복하게 살았답니다!`
    },
    prince: {
        title: "어린왕자",
        text: `조종사인 '나'는 사하라 사막에 비행기가 추락하여 홀로 남겨졌어요.
그곳에서 우연히 아주 작은 별 B612호에서 온 '어린왕자'를 만났습니다.

어린왕자는 자신의 별에 있는 오만한 장미꽃과 다투고 여러 별을 여행하며 지구에 오게 되었어요.
왕, 허영심 많은 사람, 술주정뱅이, 사업가, 가로등 켜는 사람, 지리학자 등 어른들을 만나며 이상함을 느꼈죠.

지구에서 어린왕자는 수많은 장미꽃을 보고 자신의 장미꽃이 흔한 꽃인 줄 알고 슬퍼했어요. 
하지만 '여우'를 만나 "길들인다"는 것의 의미를 배우게 됩니다. 
"네 장미꽃이 소중한 이유는 네가 그 꽃을 위해 보낸 시간 때문이야."

여우의 가르침을 깨달은 어린왕자는 자신의 장미꽃을 책임지기 위해, 
뱀의 도움을 받아 무거운 몸을 버리고 자신의 별로 돌아갔답니다.`
    }
};

function showStory(storyId) {
    document.querySelector('.story-container').classList.add('hidden');
    const contentDiv = document.getElementById('story-content');
    contentDiv.classList.remove('hidden');
    
    document.getElementById('story-title').innerText = stories[storyId].title;
    document.getElementById('story-text').innerText = stories[storyId].text;
}

function hideStory() {
    document.getElementById('story-content').classList.add('hidden');
    document.querySelector('.story-container').classList.remove('hidden');
}

// --- 챗봇 로직 ---
function handleChatEnter(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const inputField = document.getElementById('chat-input');
    const message = inputField.value.trim();
    if (!message) return;

    addChatMessage(message, 'user');
    inputField.value = '';

    // 간단한 딜레이 후 봇 응답
    setTimeout(() => {
        const response = getBotResponse(message);
        addChatMessage(response, 'bot');
    }, 500);
}

function addChatMessage(text, sender) {
    const chatBox = document.getElementById('chat-box');
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);
    messageDiv.innerText = text;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotResponse(msg) {
    // 아주 간단한 키워드 기반 챗봇 로직
    if (msg.includes('안녕') || msg.includes('반가워')) {
        return "안녕! 만나서 반가워. 이야기나 게임을 하고 싶으면 언제든 말해줘!";
    } 
    
    // 콩쥐팥쥐 관련
    if (msg.includes('콩쥐') && msg.includes('누구')) {
        return "콩쥐는 옛날 옛적에 살던 아주 마음씨 착한 소녀야. 새어머니와 팥쥐에게 구박을 받지만, 동물들의 도움으로 행복해진단다.";
    }
    if (msg.includes('팥쥐')) {
        return "팥쥐는 콩쥐를 괴롭히는 심술궂은 새언니야.";
    }
    if (msg.includes('두꺼비') || msg.includes('동물')) {
        return "두꺼비, 참새 떼, 검은 소가 콩쥐가 힘든 일을 할 때 도와주었어!";
    }
    if (msg.includes('꽃신') || msg.includes('원님')) {
        return "선녀님이 준 예쁜 꽃신을 원님이 줍게 되면서, 콩쥐와 원님이 만나 결혼하게 되었어.";
    }
    
    // 어린왕자 관련
    if (msg.includes('어린왕자') && (msg.includes('어디') || msg.includes('누구'))) {
        return "어린왕자는 B612호라는 아주 작은 소행성에서 온 신비로운 소년이야.";
    }
    if (msg.includes('여우') || msg.includes('길들')) {
        return "여우는 어린왕자에게 '길들인다'는 것의 의미, 즉 서로에게 특별한 존재가 되는 것에 대해 가르쳐주었어.";
    }
    if (msg.includes('장미') || msg.includes('꽃')) {
        return "어린왕자의 별에는 거만하지만 속은 여린 장미꽃이 한 송이 있어. 어린왕자가 아주 소중히 여기지.";
    }
    if (msg.includes('사막') || msg.includes('비행사')) {
        return "조종사는 비행기가 고장나서 사하라 사막에 불시착했고, 거기서 어린왕자를 만났어.";
    }

    // 모르는 질문에 대한 똑똑한(?) 척하는 응답 패턴
    const fallbacks = [
        `음... '${msg}'에 대해서는 내가 도서관 책을 좀 더 찾아봐야 할 것 같아! 대신 콩쥐팥쥐나 어린왕자에 대해 물어보는 건 어때?`,
        `앗, 그건 내가 아직 모르는 이야기야. 혹시 어린왕자의 장미꽃이나 콩쥐의 꽃신에 대해 이야기해볼까?`,
        `정말 흥미로운 질문이네! 도서관 사서 선생님께 '${msg}'에 대해 책이 있는지 여쭤보자!`,
        `내가 똑똑한 챗봇이긴 하지만 그건 조금 어렵네 😅 콩쥐팥쥐 이야기에서 제일 좋아하는 장면이 뭐야?`,
        `삐리릭... 🤖 그 정보는 아직 내 머릿속에 없어. 대신 다른 재미있는 이야기를 해줄까?`
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

// --- 게임 로직 (카드 짝맞추기) ---
const cardData = {
    kongji: ["🏺", "🏺", "🐸", "🐸", "🐦", "🐦", "👠", "👠"],
    prince: ["👑", "👑", "🦊", "🦊", "🌹", "🌹", "🐍", "🐍"]
};

let cards = [];
let flippedCards = [];
let matchedCount = 0;
let lockBoard = false;

function startGame(type) {
    document.querySelector('.game-selection').classList.add('hidden');
    document.getElementById('game-container').classList.remove('hidden');
    
    document.getElementById('game-title').innerText = type === 'kongji' ? '🏺 콩쥐팥쥐 카드 맞추기' : '👑 어린왕자 카드 맞추기';
    document.getElementById('end-btn').classList.remove('hidden');
    document.getElementById('game-result').innerText = '';
    
    // 카드 섞기
    cards = [...cardData[type]].sort(() => Math.random() - 0.5);
    flippedCards = [];
    matchedCount = 0;
    lockBoard = false;
    
    const board = document.getElementById('game-board');
    board.innerHTML = '';
    
    cards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.dataset.emoji = emoji;
        card.dataset.index = index;
        card.innerText = '❓';
        card.addEventListener('click', flipCard);
        board.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard) return;
    if (this === flippedCards[0]) return;
    if (this.classList.contains('matched')) return;

    this.classList.add('flipped');
    this.innerText = this.dataset.emoji;
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        checkForMatch();
    }
}

function checkForMatch() {
    let isMatch = flippedCards[0].dataset.emoji === flippedCards[1].dataset.emoji;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    flippedCards[0].classList.add('matched');
    flippedCards[1].classList.add('matched');
    matchedCount += 2;
    flippedCards = [];
    
    if (matchedCount === cards.length) {
        document.getElementById('game-result').innerText = '🎉 축하해! 모든 카드를 다 맞췄어! 🎉';
    }
}

function unflipCards() {
    lockBoard = true;

    setTimeout(() => {
        flippedCards[0].classList.remove('flipped');
        flippedCards[1].classList.remove('flipped');
        flippedCards[0].innerText = '❓';
        flippedCards[1].innerText = '❓';
        flippedCards = [];
        lockBoard = false;
    }, 1000);
}

function endGame() {
    document.getElementById('game-container').classList.add('hidden');
    document.querySelector('.game-selection').classList.remove('hidden');
    document.getElementById('end-btn').classList.add('hidden');
}
