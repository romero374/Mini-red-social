const postContent = document.getElementById('postContent');
const postButton = document.getElementById('postButton');
const feed = document.getElementById('feed');

// Cargar publicaciones del LocalStorage
let posts = JSON.parse(localStorage.getItem('posts')) || [];

// Mostrar publicaciones
function renderPosts() {
  feed.innerHTML = '';
  posts.forEach((post, index) => {
    const postDiv = document.createElement('div');
    postDiv.classList.add('post');
    postDiv.innerHTML = `
      <p>${post.text}</p>
      <div class="actions">
        <button onclick="likePost(${index})">❤️ ${post.likes}</button>
        <button onclick="toggleComment(${index})">💬 Comentar</button>
        <button onclick="deletePost(${index})">🗑️ Eliminar</button>
      </div>
      <div class="comments" id="comments-${index}">
        ${post.comments.map(c => `<div class="comment">${c}</div>`).join('')}
      </div>
      <div class="comment-box" id="comment-box-${index}" style="display:none;">
        <input type="text" id="comment-input-${index}" placeholder="Escribe un comentario..." />
        <button onclick="addComment(${index})">Enviar</button>
      </div>
    `;
    feed.appendChild(postDiv);
  });
}

renderPosts();

// Crear publicación
postButton.addEventListener('click', () => {
  const text = postContent.value.trim();
  if (text === '') return;

  posts.unshift({
    text,
    likes: 0,
    comments: []
  });

  postContent.value = '';
  savePosts();
  renderPosts();
});

// Guardar en LocalStorage
function savePosts() {
  localStorage.setItem('posts', JSON.stringify(posts));
}

// Dar like
function likePost(index) {
  posts[index].likes++;
  savePosts();
  renderPosts();
}

// Mostrar / ocultar comentarios
function toggleComment(index) {
  const box = document.getElementById(`comment-box-${index}`);
  box.style.display = box.style.display === 'none' ? 'block' : 'none';
}

// Agregar comentario
function addComment(index) {
  const input = document.getElementById(`comment-input-${index}`);
  const comment = input.value.trim();
  if (comment === '') return;

  posts[index].comments.push(comment);
  input.value = '';
  savePosts();
  renderPosts();
}

// Eliminar publicación
function deletePost(index) {
  posts.splice(index, 1);
  savePosts();
  renderPosts();
}
