// Tüm oyunları çekmece
export const getAllGames = async () => {
    try {
        const response = await fetch("http://localhost:3000/games")
        const data = await response.json()
        return data
    } catch (error) {
        console.log(error,"hata")
    }
}

// Her bir oyunu silmece
export const deleteGame = async (id) => {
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
// Oyun eklemece
export const postNewGame = async (newGame) => {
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