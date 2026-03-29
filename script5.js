window.onload = function() {
    const welcomeAudio = document.getElementById('welcomeAudio');
    const startContainer = document.getElementById('startContainer');
    const welcomeContainer = document.getElementById('welcomeContainer');
    const skipButton = document.getElementById('skipButton');

    welcomeAudio.play();

    welcomeAudio.onended = function() {
        welcomeContainer.style.display = 'none';
        startContainer.style.display = 'block';
    };

    skipButton.addEventListener('click', function() {
        welcomeAudio.pause();
        welcomeContainer.style.display = 'none';
        startContainer.style.display = 'block';
    });
};

document.getElementById('startButton').addEventListener('click', function() {
    document.getElementById('startContainer').style.display = 'none';
    document.getElementById('teachingContainer').style.display = 'block';

    // Start the first lesson audio
    playLessonAudio('lesson1Audio');
});

document.getElementById('proceedButton').addEventListener('click', function() {
    document.getElementById('teachingContainer').style.display = 'none';
    document.getElementById('gameContainer').style.display = 'block';

    // Set the initial image
    document.getElementById('wasteImage').src = wasteItems[0].src;
});

function showLesson(lessonId, lessonNumber) {
    const lessons = document.querySelectorAll('.lesson');
    lessons.forEach(lesson => {
        lesson.style.display = 'none';
    });
    document.getElementById(lessonId).style.display = 'block';

    // Update the progress indicator
    document.getElementById('progressIndicator').innerText = `Lesson ${lessonNumber} of 4`;

    // Play the corresponding lesson audio
    playLessonAudio(`${lessonId}Audio`);
}

function playLessonAudio(audioId) {
    const audios = document.querySelectorAll('audio');
    audios.forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
    });
    const audioElement = document.getElementById(audioId);
    audioElement.play();
}

let currentWasteIndex = 0;
let correctAnswers = 0;
const wasteItems = [
    { src: 'o1.jpeg', type: 'organic' },
    { src: 'g5.jpeg', type: 'general' },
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
    { src: 'g3.jpeg', type: 'general' },
    { src: 'o5.jpeg', type: 'organic' },
    { src: 'h6.jpeg', type: 'hazardous' },
    { src: 'g4.jpeg', type: 'general' },
    { src: 'r6.jpeg', type: 'recyclable' },
    { src: 'o6.jpeg', type: 'organic' }
];

let totalCorrectAnswers = 0;

function checkAnswer(selectedType) {
    const currentWaste = wasteItems[currentWasteIndex];
    const feedbackContainer = document.getElementById('feedback');
    const clapAudio = document.getElementById('clapAudio');
    const loseAudio = document.getElementById('loseAudio');

    if (selectedType === currentWaste.type) {
        feedbackContainer.innerHTML = 'Correct! 😊';
        clapAudio.play();
        correctAnswers++;
        totalCorrectAnswers++;
    } else {
        feedbackContainer.innerHTML = 'Wrong, try again! 😢';
        loseAudio.play();
    }

    currentWasteIndex++;
    if (currentWasteIndex < wasteItems.length) {
        document.getElementById('wasteImage').src = wasteItems[currentWasteIndex].src;
    } else {
        displayResults();
    }
}

function displayResults() {
    document.getElementById('gameContainer').style.display = 'none';
    document.getElementById('resultContainer').style.display = 'block';
    document.getElementById('resultText').innerText = `You got ${correctAnswers} correct answers on the first attempt!`;
    document.getElementById('totalCorrectAnswers').innerText = `Total correct answers: ${totalCorrectAnswers}`;
}
function skipAudio(audioId) {
    var audio = document.getElementById(audioId);
    if (audio) {
        audio.pause();
        audio.currentTime = 0;
    }
}


