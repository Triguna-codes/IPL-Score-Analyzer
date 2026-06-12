// Handles fading out the welcome layout view screen overlay
function launchDashboard() {
    const welcomeScreen = document.getElementById("welcomeScreen");
    welcomeScreen.classList.add("hidden");
}

// Reusable Sliding Window Function based on Sir's optimization technique
function findTargetPhase(array, windowSize, findMin = false) {
    if (array.length < windowSize) return { label: "N/A", runs: 0 };

    let currentSum = 0;
    for (let i = 0; i < windowSize; i++) {
        currentSum += array[i];
    }

    let targetRuns = currentSum;
    let targetLabel = `Overs 1 - ${windowSize}`;

    let left = 0;
    for (let right = windowSize; right < array.length; right++) {
        currentSum = currentSum + array[right] - array[left];
        left++;

        let currentLabel = `Overs ${left + 1} - ${right + 1}`;
        
        if (findMin) {
            if (currentSum < targetRuns) {
                targetRuns = currentSum;
                targetLabel = currentLabel;
            }
        } else {
            if (currentSum > targetRuns) {
                targetRuns = currentSum;
                targetLabel = currentLabel;
            }
        }
    }
    return { label: targetLabel, runs: targetRuns };
}

function runCoachAnalysis() {
    const rawInput = document.getElementById("runsInput").value;
    const matchRuns = rawInput.split(',').map(num => parseInt(num.trim())).filter(num => !isNaN(num));

    if (matchRuns.length === 0) {
        alert("Please enter a valid sequence of runs.");
        return;
    }

    // Build the scoreboard visualization dynamically
    const scoreboardDiv = document.getElementById("scoreboard");
    scoreboardDiv.innerHTML = "";
    for (let i = 0; i < matchRuns.length; i++) {
        scoreboardDiv.innerHTML += `
            <div class="over-box">
                <span>Ov ${i + 1}</span>
                <strong>${matchRuns[i]}</strong>
            </div>`;
    }
    document.getElementById("scoreboardCard").style.display = "block";

    // 1. Calculate Sliding Window Targets
    const max3 = findTargetPhase(matchRuns, 3, false);
    const max4 = findTargetPhase(matchRuns, 4, false);
    const min4 = findTargetPhase(matchRuns, 4, true);

    document.getElementById("best3OverText").innerHTML = `🔹 Max of 3 consecutive elements: <strong>${max3.runs} runs</strong> (${max3.label})`;
    document.getElementById("best4OverText").innerHTML = `🔹 Max of 4 consecutive elements: <strong>${max4.runs} runs</strong> (${max4.label})`;
    document.getElementById("worst4OverText").innerHTML = `🔸 Min of 4 consecutive elements: <strong>${min4.runs} runs</strong> (${min4.label})`;

    // 2. Calculate Segment Targets
    // Middle Overs: Overs 7 to 15 (array indices 6 to 14)
    if (matchRuns.length >= 15) {
        let middleSum = 0;
        for (let i = 6; i < 15; i++) middleSum += matchRuns[i];
        document.getElementById("middleOversText").innerHTML = `🛡️ Middle overs sum (7-15): <strong>${middleSum} runs</strong>`;
    } else {
        document.getElementById("middleOversText").innerText = "🛡️ Middle overs sum (7-15): Not enough overs entered";
    }

    // Death Overs: Overs 16 to 20 (array indices 15 to 19)
    if (matchRuns.length >= 20) {
        let deathSum = 0;
        for (let i = 15; i < 20; i++) deathSum += matchRuns[i];
        document.getElementById("deathOversText").innerHTML = `💣 Death overs sum (16-20): <strong>${deathSum} runs</strong>`;
    } else {
        document.getElementById("deathOversText").innerText = "💣 Death overs sum (16-20): Requires 20 full overs data";
    }

    // Reveal report panels
    document.getElementById("reportSection").style.display = "block";
}

