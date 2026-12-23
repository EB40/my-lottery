// 定義號碼與顏色的對應關係 (您可以根據需求調整這些數字)
const colorMap = {
    red: [7, 12, 18, 23, 29, 34, 35, 40, 44, 45],
    blue: [1, 3, 6, 14, 15, 20, 22, 26, 31, 38, 41, 47, 49],
    green: [] // 其餘號碼自動歸類為綠色
};

function getBallColor(num) {
    if (colorMap.red.includes(num)) return 'var(--red)';
    if (colorMap.blue.includes(num)) return 'var(--blue)';
    return 'var(--green)';
}

function startDraw() {
    const ballContainer = document.getElementById('ball-container');
    const statusText = document.getElementById('status-text');
    const historyList = document.getElementById('history-list');
    const drawBtn = document.getElementById('draw-btn');

    ballContainer.innerHTML = '';
    statusText.innerText = "正在攪動機籠...";
    drawBtn.disabled = true;

    let balls = [];
    for (let i = 1; i <= 49; i++) balls.push(i);
    
    // 洗牌演算法
    for (let i = balls.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [balls[i], balls[j]] = [balls[j], balls[i]];
    }

    let count = 0;
    const maxBalls = 6;
    const interval = setInterval(() => {
        if (count < maxBalls) {
            const ballNum = balls[count];
            const ballDiv = document.createElement('div');
            ballDiv.className = 'ball';
            // 套用馬會顏色邏輯
            ballDiv.style.backgroundColor = getBallColor(ballNum);
            ballDiv.innerText = ballNum;
            ballContainer.appendChild(ballDiv);
            
            statusText.innerText = `開出第 ${count + 1} 顆球...`;
            count++;
        } else {
            clearInterval(interval);
            finishDraw(balls.slice(0, 6), statusText, historyList, drawBtn);
        }
    }, 800);
}

function finishDraw(winningNumbers, status, historyList, btn) {
    status.innerText = "開獎完成！";
    
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ":" + 
                     now.getMinutes().toString().padStart(2, '0') + ":" + 
                     now.getSeconds().toString().padStart(2, '0');
    
    // 創建歷史紀錄項
    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';
    
    // 建立球的容器
    const ballsContainer = document.createElement('div');
    ballsContainer.className = 'history-balls';
    
    winningNumbers.forEach(num => {
        const ball = document.createElement('div');
        ball.className = 'history-ball';
        ball.style.backgroundColor = getBallColor(num);
        ball.innerText = num;
        ballsContainer.appendChild(ball);
    });

    // 組裝整個記錄行：[時間] [球1, 球2...]
    historyItem.innerHTML = `<span style="font-size:0.8rem; color:#ccc;">[${timeStr}]</span>`;
    historyItem.appendChild(ballsContainer);
    
    historyList.insertBefore(historyItem, historyList.firstChild);

    btn.disabled = false;
}
