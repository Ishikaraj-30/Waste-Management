document.getElementById('startButton').addEventListener('click', function() {
    document.getElementById('startContainer').style.display = 'none';
    document.getElementById('gameContainer').style.display = 'block';
});

let currentWasteIndex = 0;
const wasteItems = [
    { src: 'images/waste1.jpg', type: 'recyclable' },
    { src: 'images/waste2.jpg', type: 'organic' },
    { src: 'images/waste3.jpg', type: 'hazardous' },
    { src: 'images/waste4.jpg', type: 'general' }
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

