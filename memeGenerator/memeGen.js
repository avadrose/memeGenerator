const form = document.getElementById('meme-form');
const memeContainer = document.getElementById('meme-container');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    //get input values
    const imgUrl = document.getElementById('imageUrl').value;
    const topCaption = document.getElementById('topCaption').value;
    const bottomCaption = document.getElementById('bottomCaption').value;

    if (!imgUrl) return;

    //generate meme elements
    const memeDiv = document.createElement('div');
    memeDiv.classList.add('meme');

    const img = document.createElement('img');
    img.src = imgUrl;
    img.alt = 'meme image';

    const topDiv = document.createElement('div');
    topDiv.classList.add('meme-text', 'top');
    topDiv.innerText = topCaption;

    const bottomDiv = document.createElement('div');
    bottomDiv.classList.add('meme-text', 'bottom');
    bottomDiv.innerText = bottomCaption;

    const removeBtn = document.createElement('button');
    removeBtn.innerText = 'X';
    removeBtn.classList.add('remove-btn');
    removeBtn.addEventListener('click', function() {
        memeDiv.remove();
    });

    memeDiv.appendChild(img);
    memeDiv.appendChild(topDiv);
    memeDiv.appendChild(bottomDiv);
    memeDiv.appendChild(removeBtn);

    memeContainer.appendChild(memeDiv);

    //clear form input
    form.reset();

});
