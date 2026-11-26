
async function getJoke() {

    let joke = document.getElementById("joke");

    joke.innerText = "Loading...";

    try {

        let response = await fetch(
            "https://joke.deno.dev"
        );

        let data = await response.json();

        joke.innerText = data.setup + "\n\n" + data.punchline;

    }

    catch (error) {

        joke.innerText = "Unable to load joke. Try again!";

    }
}
