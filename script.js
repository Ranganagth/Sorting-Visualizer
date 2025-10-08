// Global variables for state management
let array = [];
let colors = [];
let arraySize = 50;
let speed = 50; // Delay in milliseconds
let isSorting = false;
let stopSorting = false;
let comparisons = 0;
let swaps = 0;
let timerInterval;
let startTime;    

// Function to generate a new array with a default blue color
function generateArray() {
  stopSorting = true;
  array = [];
  colors = [];
  comparisons = 0;
  swaps = 0;
  for (let i = 0; i < arraySize; i++) {
    array.push(Math.floor(Math.random() * 300) + 50); 
    colors.push('blue'); // Set initial color to blue
  }
  renderArray();
  updateStatus("New array generated.");
  updateMetrics();
}

// Function to load a custom array
function loadCustomArray() {
  stopSorting = true;
  const input = document.getElementById('custom-array').value;
  const newArray = input.split(',').map(Number).filter(n => !isNaN(n));
  if (newArray.length > 0) {
    array = newArray;
    arraySize = newArray.length;
    colors = newArray.map(() => 'blue'); // Set initial colors to blue
    comparisons = 0;
    swaps = 0;
    renderArray();
    updateStatus("Custom array loaded.");
    updateMetrics();
  } else {
    updateStatus("Invalid custom array format.");
  }
}

// Function to render the array bars on the screen
function renderArray() {
  const container = document.getElementById('array-container');
  container.innerHTML = '';
  array.forEach((value, i) => {
    const bar = document.createElement('div');
    bar.style.height = `${value}px`;
    bar.style.backgroundColor = colors[i];
    bar.classList.add('array-bar');
    container.appendChild(bar);
  });
}

// Utility function to swap two elements and their colors
async function swap(i, j) {
  swaps++;
  await new Promise(res => setTimeout(res, speed));
  [array[i], array[j]] = [array[j], array[i]];
  [colors[i], colors[j]] = [colors[j], colors[i]];
  renderArray();
  updateStatus(`Swapped elements at indices ${i} and ${j}`);
  updateMetrics();
}

// Function to update the status display
function updateStatus(message) {
  document.getElementById('status-display').textContent = message;
}

// Function to update performance metrics
function updateMetrics() {
  document.getElementById('metrics-display').textContent = `Comparisons: ${comparisons} | Swaps: ${swaps}`;
}

// Function to update the complexity display
function updateComplexity(algorithm) {
  const complexities = {
    bubbleSort: { time: "O(n²)", space: "O(1)" },
    selectionSort: { time: "O(n²)", space: "O(1)" },
    insertionSort: { time: "O(n²)", space: "O(1)" },
    quickSort: { time: "O(n log n) avg", space: "O(log n)" },
    mergeSort: { time: "O(n log n)", space: "O(n)" },
    heapSort: { time: "O(n log n)", space: "O(1)" },
  };
  const comp = complexities[algorithm];
  document.getElementById('complexity-display').textContent = `Time: ${comp.time} | Space: ${comp.space}`;
}

// Function to reset the visualization
function reset() {
  stopSorting = true;
  isSorting = false;
  setTimeout(() => {
    generateArray();
    document.getElementById('algorithm-display').textContent = '';
    document.getElementById('complexity-display').textContent = '';
    updateStatus("Resetting...");
    stopSorting = false;
  }, speed * 2);
}

// Event handler for speed slider
function updateSpeed() {
  speed = 210 - document.getElementById('speed').value;
}

// Event handler for array size slider
function updateArraySize() {
  arraySize = document.getElementById('size').value;
  if (!isSorting) {
    generateArray();
  }
}

// Main function to start sorting
async function startSorting(algorithm) {
  if (isSorting) {
    return;
  }
  isSorting = true;
  stopSorting = false;
  comparisons = 0;
  swaps = 0;
  document.getElementById('algorithm-display').textContent = `Current Algorithm: ${algorithm}`;
  updateComplexity(algorithm);
  
  const bars = document.getElementsByClassName('array-bar');
  switch (algorithm) {
    case 'bubbleSort':
      await bubbleSort();
      break;
    case 'selectionSort':
      await selectionSort();
      break;
    case 'insertionSort':
      await insertionSort();
      break;
    case 'quickSort':
      await quickSort(0, array.length - 1);
      break;
    case 'mergeSort':
      await mergeSort(0, array.length - 1);
      break;
    case 'heapSort':
      await heapSort();
      break;
    default:
      console.error('Unknown sorting algorithm');
      isSorting = false;
      return;
  }
  
  isSorting = false;
  if (!stopSorting) {
    updateStatus(`${algorithm} completed.`);
    for (let i = 0; i < bars.length; i++) {
        bars[i].style.backgroundColor = 'green';
    }
  } else {
    updateStatus("Sorting stopped.");
  }
}

// --- Sorting Algorithm Implementations ---

async function bubbleSort() {
  const bars = document.getElementsByClassName('array-bar');
  for (let i = 0; i < array.length - 1 && !stopSorting; i++) {
    for (let j = 0; j < array.length - i - 1 && !stopSorting; j++) {
      bars[j].style.backgroundColor = 'red';
      bars[j + 1].style.backgroundColor = 'red';
      updateStatus(`Comparing elements at index ${j} and ${j + 1}`);
      
      await new Promise(res => setTimeout(res, speed));
      comparisons++;
      
      if (array[j] > array[j + 1]) {
        await swap(j, j + 1);
      }
      
      if (!stopSorting) {
        bars[j].style.backgroundColor = 'blue';
        bars[j + 1].style.backgroundColor = 'blue';
      }
    }
    if (!stopSorting) {
      bars[array.length - 1 - i].style.backgroundColor = 'green';
    }
  }
}

async function selectionSort() {
  const bars = document.getElementsByClassName('array-bar');
  for (let i = 0; i < array.length - 1 && !stopSorting; i++) {
    let minIndex = i;
    bars[i].style.backgroundColor = 'purple'; // Mark the current position
    
    for (let j = i + 1; j < array.length && !stopSorting; j++) {
      bars[j].style.backgroundColor = 'red';
      updateStatus(`Finding minimum: comparing with element at index ${j}`);
      
      await new Promise(res => setTimeout(res, speed));
      comparisons++;
      
      if (array[j] < array[minIndex]) {
        bars[minIndex].style.backgroundColor = 'blue';
        minIndex = j;
        bars[minIndex].style.backgroundColor = 'purple';
      } else {
        bars[j].style.backgroundColor = 'blue';
      }
    }
    
    if (minIndex !== i) {
      await swap(i, minIndex);
    }
    
    if (!stopSorting) {
      bars[i].style.backgroundColor = 'green';
    }
  }
  if (!stopSorting) {
    const bars = document.getElementsByClassName('array-bar');
    bars[array.length - 1].style.backgroundColor = 'green';
  }
}

async function insertionSort() {
    const bars = document.getElementsByClassName('array-bar');
    for (let i = 1; i < array.length && !stopSorting; i++) {
        let key = array[i];
        let j = i - 1;
        
        bars[i].style.backgroundColor = 'red';
        await new Promise(res => setTimeout(res, speed));
        
        while (j >= 0 && array[j] > key && !stopSorting) {
            comparisons++;
            updateStatus(`Shifting element at index ${j}`);
            
            array[j + 1] = array[j];
            bars[j+1].style.height = `${array[j+1]}px`;
            bars[j+1].style.backgroundColor = 'red';
            
            j = j - 1;
            await new Promise(res => setTimeout(res, speed));
        }
        
        if (!stopSorting) {
            array[j + 1] = key;
            bars[j + 1].style.height = `${key}px`;
            bars[j + 1].style.backgroundColor = 'blue';
            swaps++;
        }
        for (let k = 0; k <= i; k++) {
            if (!stopSorting) {
                bars[k].style.backgroundColor = 'green';
            }
        }
    }
    renderArray();
    updateMetrics();
}

async function quickSort(low, high) {
  if (low < high && !stopSorting) {
    const pi = await partition(low, high);
    await quickSort(low, pi - 1);
    await quickSort(pi + 1, high);
  }
  if (!stopSorting && low >= 0 && high >= 0 && low < array.length && high < array.length) {
    const bars = document.getElementsByClassName('array-bar');
    bars[low].style.backgroundColor = 'green';
    bars[high].style.backgroundColor = 'green';
  }
}

async function partition(low, high) {
  const pivot = array[high];
  const bars = document.getElementsByClassName('array-bar');
  bars[high].style.backgroundColor = 'blue';
  updateStatus(`Pivot chosen at index ${high}`);
  
  let i = low - 1;
  
  for (let j = low; j < high && !stopSorting; j++) {
    bars[j].style.backgroundColor = 'red';
    await new Promise(res => setTimeout(res, speed));
    comparisons++;
    if (array[j] <= pivot) {
      i++;
      await swap(i, j);
    }
    bars[j].style.backgroundColor = 'blue';
  }
  
  await swap(i + 1, high);
  bars[high].style.backgroundColor = 'blue';
  return i + 1;
}

async function mergeSort(left, right) {
    if (left >= right || stopSorting) {
        return;
    }
    const mid = Math.floor((left + right) / 2);
    
    // Visualize the split
    for(let i = left; i <= right; i++) {
        const bars = document.getElementsByClassName('array-bar');
        bars[i].style.backgroundColor = 'red';
    }
    await new Promise(res => setTimeout(res, speed));

    await mergeSort(left, mid);
    await mergeSort(mid + 1, right);
    await merge(left, mid, right);
    
    // Visualize the merge completion
    if (!stopSorting) {
      for(let i = left; i <= right; i++) {
          const bars = document.getElementsByClassName('array-bar');
          bars[i].style.backgroundColor = 'green';
      }
      await new Promise(res => setTimeout(res, speed));
    }
}

async function merge(left, mid, right) {
    const leftArray = array.slice(left, mid + 1);
    const rightArray = array.slice(mid + 1, right + 1);
    
    let i = 0, j = 0, k = left;
    
    while (i < leftArray.length && j < rightArray.length && !stopSorting) {
        comparisons++;
        const bars = document.getElementsByClassName('array-bar');
        bars[k].style.backgroundColor = 'red';
        
        if (leftArray[i] <= rightArray[j]) {
            array[k] = leftArray[i];
            i++;
        } else {
            array[k] = rightArray[j];
            j++;
        }
        k++;
        swaps++;
        renderArray();
        updateMetrics();
        await new Promise(res => setTimeout(res, speed));
    }
    
    while (i < leftArray.length && !stopSorting) {
        array[k] = leftArray[i];
        k++;
        i++;
        swaps++;
        renderArray();
        updateMetrics();
        await new Promise(res => setTimeout(res, speed));
    }
    
    while (j < rightArray.length && !stopSorting) {
        array[k] = rightArray[j];
        k++;
        j++;
        swaps++;
        renderArray();
        updateMetrics();
        await new Promise(res => setTimeout(res, speed));
    }
}

async function heapSort() {
    const n = array.length;
    const bars = document.getElementsByClassName('array-bar');
    
    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0 && !stopSorting; i--) {
        await heapify(n, i);
    }
    
    // Extract elements from heap one by one
    for (let i = n - 1; i > 0 && !stopSorting; i--) {
        bars[0].style.backgroundColor = 'red';
        bars[i].style.backgroundColor = 'red';
        await new Promise(res => setTimeout(res, speed));
        
        await swap(0, i);
        
        bars[i].style.backgroundColor = 'green';
        await heapify(i, 0);
    }
    bars[0].style.backgroundColor = 'green';
}

async function heapify(n, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    const bars = document.getElementsByClassName('array-bar');
    
    if (left < n) {
        comparisons++;
        if (array[left] > array[largest]) {
            largest = left;
        }
    }
    
    if (right < n) {
        comparisons++;
        if (array[right] > array[largest]) {
            largest = right;
        }
    }

    if (largest !== i) {
        await swap(i, largest);
        await heapify(n, largest);
    }
}

const AUXILIARY_SPACE_USAGE = {
    bubbleSort: "O(1) (In-place)",
    selectionSort: "O(1) (In-place)",
    insertionSort: "O(1) (In-place)",
    quickSort: "O(log n) (Stack Space)",
    mergeSort: "O(n) (Temporary Array)",
    heapSort: "O(1) (In-place)",
};

// Function to display final time and space metrics
function updateFinalMetrics(timeMs, algorithm) {
    const space = AUXILIARY_SPACE_USAGE[algorithm];
    document.getElementById('final-metrics-display').innerHTML = 
        `<strong>Final Time:</strong> ${timeMs.toFixed(2)} ms<br>
         <strong>Auxiliary Space:</strong> ${space}`;
}

// Function to clear the final metrics display when starting a new sort
function clearFinalMetrics() {
    document.getElementById('final-metrics-display').innerHTML = '';
}


// --- Main function to start sorting (UPDATED) ---
async function startSorting(algorithm) {
    if (isSorting) {
        return;
    }
    isSorting = true;
    stopSorting = false;
    comparisons = 0;
    swaps = 0;
    clearFinalMetrics(); // Clear previous results and stop any old timers
    
    document.getElementById('algorithm-display').textContent = `Current Algorithm: ${algorithm}`;
    updateComplexity(algorithm);
    
    // START LIVE TIMER HERE
    startLiveTimer();

    // ... (The rest of the switch statement remains the same, executing the sort)
    switch (algorithm) {
        case 'bubbleSort':
            await bubbleSort();
            break;
        case 'selectionSort':
            await selectionSort();
            break;
        case 'insertionSort':
            await insertionSort();
            break;
        case 'quickSort':
            await quickSort(0, array.length - 1);
            break;
        case 'mergeSort':
            await mergeSort(0, array.length - 1);
            break;
        case 'heapSort':
            await heapSort();
            break;
        default:
            console.error('Unknown sorting algorithm');
            isSorting = false;
            return;
    }
    
    // Stop Timer
   // Stop Timer and get the final elapsed time
    const elapsedTime = stopLiveTimer(algorithm); 
    
    isSorting = false;
    if (!stopSorting) {
        updateStatus(`${algorithm} completed.`);
        
        const bars = document.getElementsByClassName('array-bar');
        for (let i = 0; i < bars.length; i++) {
            bars[i].style.backgroundColor = 'green';
        }
    } else {
        updateStatus("Sorting stopped.");
    }
}

function updateLiveTime() {
    if (startTime) {
        const currentTime = performance.now();
        const elapsedTime = currentTime - startTime;
        document.getElementById('final-metrics-display').innerHTML = 
            `<strong>Live Time:</strong> ${elapsedTime.toFixed(2)} ms<br>
             <strong>Auxiliary Space:</strong> Calculating...`;
    }
}

// Function to start the live timer
function startLiveTimer() {
    startTime = performance.now();
    // Update the time every 10 milliseconds (fast and independent update for smoothness)
    timerInterval = setInterval(updateLiveTime, 10); 
}

// Function to stop the live timer and display final space/time
function stopLiveTimer(algorithm) {
    clearInterval(timerInterval); // Stop the interval timer
    const endTime = performance.now();
    const elapsedTime = endTime - startTime;
    
    // Display the final, accurate metrics
    const space = AUXILIARY_SPACE_USAGE[algorithm];
    document.getElementById('final-metrics-display').innerHTML = 
        `<strong>Final Time:</strong> ${elapsedTime.toFixed(2)} ms<br>
         <strong>Auxiliary Space:</strong> ${space}`;
    
    return elapsedTime;
}

// Function to clear the final metrics display when starting a new sort
function clearFinalMetrics() {
    document.getElementById('final-metrics-display').innerHTML = '';
    // Also clear the interval in case it was running from a previous stop/reset attempt
    clearInterval(timerInterval); 
}


// Initialize the application on page load
window.onload = function() {
  generateArray();
  document.getElementById('speed').value = 210 - speed;
  document.getElementById('size').value = arraySize;
  updateStatus("Click 'Generate' or a sorting algorithm to begin!");
  updateMetrics();
};