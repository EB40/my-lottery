function startDraw() {
    const ballContainer = document.getElementById('ball-container');
    const statusText = document.getElementById('status-text');
    const historyList = document.getElementById('history-list');
    const drawBtn = document.getElementById('draw-btn');

    // 重置狀態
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

    // 模擬開獎動畫
    let count = 0;
    const maxBalls = 6;
    const interval = setInterval(() => {
        if (count < maxBalls) {
            const ballNum = balls[count];
            const ballDiv = document.createElement('div');
            ballDiv.className = 'ball';
            const colors = ['#ff4500', '#ffd700', '#1e90ff', '#32cd32', '#ff1493'];
            ballDiv.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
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
    
    // 加入號碼記錄
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ":" + 
                     now.getMinutes().toString().padStart(2, '0') + ":" + 
                     now.getSeconds().toString().padStart(2, '0');
    
    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';
    historyItem.innerText = `[${timeStr}] ${winningNumbers.join(', ')}`;
    
    // 將最新的記錄放在最上面
    historyList.insertBefore(historyItem, historyList.firstChild);

    btn.disabled = false;
}
