const amount = document.getElementById("post-amount");
const statusBar = document.getElementById("status");
const posts = document.getElementById("post-list");
const btn = document.getElementById("btn");

btn.addEventListener('click', getPosts);

async function getPosts() {
    const url = "https://jsonplaceholder.typicode.com/posts ";

    try {
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
        posts.innerHTML = data.map(postList);
    } catch (e) {
        console.log("error" + e.message);
    }

}

function postList(data) {
    return [data.title, data.body].join(" ");
}
