// 嚴格按照您的附圖定義號碼顏色
const colorMap = {
    red: [1, 2, 7, 8, 12, 13, 18, 19, 23, 24, 29, 30, 34, 35, 40, 45, 46],
    blue: [3, 4, 9, 10, 14, 15, 20, 25, 26, 31, 36, 37, 41, 42, 47, 48],
    green: [5, 6, 11, 16, 17, 21, 22, 27, 28, 32, 33, 38, 39, 43, 44, 49]
};

function getBallColor(num) {
    if (colorMap.red.includes(num)) return 'var(--red)';
    if (colorMap.blue.includes(num)) return 'var(--blue)';
    if (colorMap.green.includes(num)) return 'var(--green)';
    return '#ccc'; 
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
    
    for (let i = balls.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [balls[i], balls[j]] = [balls[j], balls[i]];
    }

    let count = 0;
    const maxBalls = 6;
    
    const interval = setInterval(() => {
        if (count < maxBalls) {
            const ballNum = balls[count];
            
            // 創建外層彩色環
            const ringDiv = document.createElement('div');
            ringDiv.className = 'ball-ring';
            ringDiv.style.backgroundColor = getBallColor(ballNum);
            
            // 創建內層白色底
            const innerDiv = document.createElement('div');
            innerDiv.className = 'ball-inner';
            innerDiv.innerText = ballNum;
            
            // 組合在一起
            ringDiv.appendChild(innerDiv);
            ballContainer.appendChild(ringDiv);
            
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
    const timeStr = [now.getHours(), now.getMinutes(), now.getSeconds()]
                   .map(n => n.toString().padStart(2, '0')).join(':');
    
    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';
    
    const timeTag = document.createElement('span');
    timeTag.style.cssText = "font-size:0.8rem; color:#ccc; margin-right:10px;";
    timeTag.innerText = `[${timeStr}]`;
    
    const ballsContainer = document.createElement('div');
    ballsContainer.className = 'history-balls';
    
    winningNumbers.forEach(num => {
        const ball = document.createElement('div');
        ball.className = 'history-ball';
        ball.style.backgroundColor = getBallColor(num);
        ball.innerText = num;
        ballsContainer.appendChild(ball);
    });

    historyItem.appendChild(timeTag);
    historyItem.appendChild(ballsContainer);
    
    historyList.insertBefore(historyItem, historyList.firstChild);
    btn.disabled = false;
}
