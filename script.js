function finishDraw(winningNumbers, status, historyList, btn) {
    status.innerText = "開獎完成！";
    
    // 檢查是否成功抓到歷史紀錄區域
    if (historyList) {
        const now = new Date();
        const timeStr = now.getHours().toString().padStart(2, '0') + ":" + 
                         now.getMinutes().toString().padStart(2, '0') + ":" + 
                         now.getSeconds().toString().padStart(2, '0');
        
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        // 將號碼轉為字串並去除重複（若有需要）
        historyItem.innerText = `[${timeStr}] ${winningNumbers.join(', ')}`;
        
        // 將最新的記錄放在最上面
        historyList.insertBefore(historyItem, historyList.firstChild);
    } else {
        console.error("找不到歷史紀錄區塊 (history-list)");
    }

    btn.disabled = false;
}
