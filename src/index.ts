 interface MaxAreaResult {
    maxArea: number;
    bestLeft: number;
    bestRight: number;
    bestHeight: number;
}
 
let currentHeights: number[] = [6, 2, 5, 4, 5, 1, 6];
 
const histogramContainer = document.getElementById('histogram-container') as HTMLDivElement;
const btnGenerate = document.getElementById('btn-generate') as HTMLButtonElement;
const btnSolve = document.getElementById('btn-solve') as HTMLButtonElement;
const txtMaxArea = document.getElementById('txt-max-area') as HTMLSpanElement;
const txtHeights = document.getElementById('txt-heights') as HTMLSpanElement;
 
const calculateMaxArea = (heights: number[]): MaxAreaResult => {
    let maxArea = 0;
    let bestLeft = 0;
    let bestRight = 0;
    let bestHeight = 0;
    const n = heights.length;
 
    for (let i = 0; i < n; i++) {
        let currentHeight = heights[i];
        if (currentHeight === undefined) continue;
 
        let left = i;
        while (left > 0 && heights[left - 1]! >= currentHeight) {
            left--;
        }
 
        let right = i;
        while (right < n - 1 && heights[right + 1]! >= currentHeight) {
            right++;
        }
 
        let width = right - left + 1;
        let area = currentHeight * width;

        if (area > maxArea) {
            maxArea = area;
            bestLeft = left;
            bestRight = right;
            bestHeight = currentHeight;
        }
    }

    return { maxArea, bestLeft, bestRight, bestHeight };
}
 
const generateRandomHeights = (): number[] => {
    const size = 7;
    const randomized: number[] = [];
    for (let i = 0; i < size; i++) {
        const height = Math.floor(Math.random() * 8) + 1;
        randomized.push(height);
    }
    return randomized;
}

const renderHistogram = (heights: number[]): void => {
    histogramContainer.innerHTML = '';
    txtMaxArea.textContent = '0';
    txtHeights.textContent = JSON.stringify(heights);

    heights.forEach((h) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'bar-wrapper';

        const label = document.createElement('span');
        label.className = 'bar-label';
        label.textContent = h.toString();

        const bar = document.createElement('div');
        bar.className = 'bar';
   
        bar.style.height = `${h * 12}%`;

        wrapper.appendChild(label);
        wrapper.appendChild(bar);
        histogramContainer.appendChild(wrapper);
    });
}
 
const handleSolve = (): void => {
    const result = calculateMaxArea(currentHeights);
    txtMaxArea.textContent = result.maxArea.toString();

    const barElements = histogramContainer.getElementsByClassName('bar');
 
    for (let i = 0; i < barElements.length; i++) {
        const bar = barElements[i] as HTMLDivElement;
        bar.classList.remove('highlighted');
        bar.style.height = `${currentHeights[i]! * 12}%`;

        if (i >= result.bestLeft && i <= result.bestRight) {
            bar.classList.add('highlighted');
     
            bar.style.height = `${result.bestHeight * 12}%`;
        }
    }
}
 
const handleGenerate = (): void => {
    currentHeights = generateRandomHeights();
    renderHistogram(currentHeights);
}
 
btnGenerate.addEventListener('click', handleGenerate);
btnSolve.addEventListener('click', handleSolve);
 
renderHistogram(currentHeights);