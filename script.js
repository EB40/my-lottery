function startDraw() {
    const ballContainer = document.getElementById('ball-container');
    const statusText = document.getElementById('status-text');
    const winAmountDisplay = document.getElementById('win-amount');
    const summaryText = document.getElementById('summary-text');
    const betInput = document.getElementById('bet-amount');
    const drawBtn = document.getElementById('draw-btn');

    // 重置狀態
    ballContainer.innerHTML = '';
    statusText.innerText = "正在攪動機籠...";
    winAmountDisplay.innerText = "0";
    summaryText.innerText = "等待開獎...";
    drawBtn.disabled = true;

    let balls = [];
    // 生成 1-49 的號碼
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
            finishDraw(betInput.value, statusText, winAmountDisplay, summaryText, drawBtn);
        }
    }, 800); // 每 0.8 秒出一顆球
}

function finishDraw(bet, status, winDisplay, summary, btn) {
    status.innerText = "開獎完成！";
    
    // 簡單的中獎邏輯：模擬機率中獎 (例如 20% 中獎機率)
    const isWin = Math.random() < 0.2; 
    if (isWin) {
        const prize = bet * 10;
        winDisplay.innerText = `+$${prize}`;
        summary.innerText = "恭喜中獎！🎉";
        status.style.color = "#ffd700";
    } else {
        winDisplay.innerText = "$0";
        summary.innerText = "下次再試吧。";
        status.style.color = "white";
    }

    btn.disabled = false;
}
