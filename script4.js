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

function checkAnswer(answer) {
    // Implement your answer checking logic here
}
