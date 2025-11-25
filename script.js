const form = document.getElementById('songForm');
const list = document.getElementById('songList');
const submitBtn = document.getElementById('submitBtn');

let songs = JSON.parse(localStorage.getItem('playlist')) || [];

// load existing songs when page opens
renderSongs(songs);

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const url = document.getElementById('url').value;

    const song = {
        id: Date.now(),
        title: title,
        url: url,
        dateAdded: Date.now()
    };

    songs.push(song);
    saveAndRender();
    form.reset();
});

function saveAndRender() {
    localStorage.setItem('playlist', JSON.stringify(songs));
    renderSongs(songs);
}

function renderSongs(songArray) {
    list.innerHTML = '';

    songArray.forEach(song => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${song.title}</td>
            <td><a href="${song.url}" target="_blank" class="text-info">Watch</a></td>
            <td class="text-end">
                <button class="btn btn-sm btn-warning me-2" onclick="editSong(${song.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteSong(${song.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;

        list.appendChild(row);
    });
}
function deleteSong(id){
    if(confirm('Are you sure?')){
        songs = songs.filter(song=> song.id !==id);
        saveAndRender();
    }
}

