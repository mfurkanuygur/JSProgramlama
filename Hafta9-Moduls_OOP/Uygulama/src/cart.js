import { deleteGame } from "./request.js"

// Her bir oyun kartını oluşturmaca
export const gameCard = (g) => {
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