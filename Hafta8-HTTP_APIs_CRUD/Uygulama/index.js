// Tüm oyunları çekmece
const getAllGames = async () => {
    try {
        const response = await fetch("http://localhost:3000/games")
        const data = await response.json()
        return data
    } catch (error) {
        console.log(error)
    }
}
// Sayfa yüklenince oyunları render etmece
const renderPage = async () => {
    const allGames = await getAllGames()
    const gamesList = document.getElementById("gamesList")
    gamesList.replaceChildren()
    const cards = allGames.forEach(g => {
        gamesList.append(gameCard(g))
    })
}
renderPage()

// Her bir oyun kartını oluşturmaca
const gameCard = (g) => {
    const gameCard = document.createElement("div")
    gameCard.classList.add("gameCard")

    const gamePicture = document.createElement("img")
    gamePicture.src = g.picture
    gamePicture.alt = g.name
    gamePicture.classList.add("gamePicture")

    const gameName = document.createElement("p")
    gameName.textContent = g.name
    gameName.classList.add("gameName")

    const gameProducer = document.createElement("p")
    gameProducer.textContent = g.producer
    gameProducer.classList.add("gameProducer")

    const gameCategory = document.createElement("p")
    gameCategory.textContent = g.category
    gameCategory.classList.add("gameCategory")

    const group = document.createElement("div")
    group.classList.add("group")

    group.append(gameProducer)
    group.append(gameCategory)

    const deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Sil"
    deleteBtn.addEventListener("click", () => deleteGame(g.id))

    gameCard.append(gamePicture)
    gameCard.append(gameName)
    gameCard.append(group)
    gameCard.append(deleteBtn)

    return gameCard
}
// Her bir oyunu silmece
const deleteGame = async (id) => {
    const response = await fetch(`http://localhost:3000/games/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {
        alert("Oyun silindi!");
        renderPage();
    } else {
        alert("Oyun silinemedi!");
    }

}

// Oyun Eklemece 
const gameForm = document.getElementById("gameForm");
gameForm.addEventListener("submit", async (e) => {
    e.preventDefault()
    const inputs = document.getElementsByTagName("input")
    const newGame = {
        "name": inputs[0].value,
        "picture": inputs[1].value,
        "producer": inputs[2].value,
        "category": inputs[3].value,
    }
    await postNewGame(newGame)
});
const postNewGame = async (newGame) => {
    const response = await fetch("http://localhost:3000/games", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(newGame)
    })

    if (response.ok) {
        await renderPage()
        gameForm.reset()
        alert("veri eklendi")
    }
    else {
        alert("oyun eklenemedi")
    }
}
