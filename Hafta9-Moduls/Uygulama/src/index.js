import { getAllGames, postNewGame } from "./request.js"
import { gameCard } from "./cart.js"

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

// Oyun Ekleme Formu
export const gameForm = document.getElementById("gameForm");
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




