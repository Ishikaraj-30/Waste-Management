document.getElementById('startButton').addEventListener('click', function() {
    document.getElementById('startContainer').style.display = 'none';
    document.getElementById('gameContainer').style.display = 'block';
});

let currentWasteIndex = 0;
const wasteItems = [
    
    { src: 'o1.jpeg', type: 'organic' },
    { src: 'g3.jpeg', type: 'general' },
    { src: 'r1.jpeg', type: 'recyclable' },
    { src: 'o2.jpeg', type: 'organic' },
    { src: 'r2.jpeg', type: 'recyclable' },
    { src: 'h1.jpeg', type: 'hazardous' },
    { src: 'g1.jpeg', type: 'general' },
    { src: 'h2.jpeg', type: 'hazardous' },
    { src: 'o3.jpeg', type: 'organic' },
    { src: 'r3.jpeg', type: 'recyclable' },
    { src: 'h3.jpeg', type: 'hazardous' },
    { src: 'g2.jpeg', type: 'general' },
    { src: 'r4.jpeg', type: 'recyclable' },
    { src: 'h4.jpeg', type: 'hazardous' },
    { src: 'o4.jpeg', type: 'organic' },
    { src: 'h5.jpeg', type: 'hazardous' },
    { src: 'r5.jpeg', type: 'recyclable' },
    { src: 'g5.jpeg', type: 'general' },
    { src: 'o5.jpeg', type: 'organic' },
    { src: 'h6.jpeg', type: 'hazardous' },
    { src: 'g4.jpeg', type: 'general' },
    { src: 'r6.jpeg', type: 'recyclable' },
    { src: 'o6.jpeg', type: 'organic' }
];

function checkAnswer(selectedType) {
    const currentWaste = wasteItems[currentWasteIndex];
    const feedbackContainer = document.getElementById('feedback');
    if (selectedType === currentWaste.type) {
        feedbackContainer.innerHTML = 'Correct! 😊';
        currentWasteIndex = (currentWasteIndex + 1) % wasteItems.length;
        document.getElementById('wasteImage').src = wasteItems[currentWasteIndex].src;
    } else {
        feedbackContainer.innerHTML = 'Wrong, try again! 😢';
    }
}
