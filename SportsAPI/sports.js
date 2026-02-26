const searchplayer=()=>{
    const value=document.getElementById("search-box").value;
    const container = document.getElementById("player-container");
    container.innerHTML = "";  // ✅ Clear only for search
    fetch(`https://www.thesportsdb.com/api/v1/json/123/searchplayers.php?p=${value}`)
    .then(response=>response.json())
    .then((data)=>{
        console.log(data.player);
        displaydata(data.player);
    })
}

const displaydata=(players, isSearch)=>{
    const container=document.getElementById("player-container");
    
    if (!players && isSearch) {
        container.innerHTML = "<h3>No Player Found</h3>";
        return;
    }

    players.forEach((player)=>{
        const div=document.createElement("div");
        div.classList.add("player-card");
        div.innerHTML=`
        <img src="${player.strCutout}" alt="IMAGE" width="150">
        <h3>${player.strPlayer}</h3>
        <p>Team : ${player.strTeam}</p>
        <button>Details</button>
        <button onclick="addcart('${player.strCutout}', '${player.strPlayer}')">Add to team</button>
        `;

        container.appendChild(div);
    })
};

const addcart=(img,name)=>{
    const cart=document.getElementById("cart");

    const div=document.createElement("div");
    div.classList.add("cart-info");
    div.innerHTML=`
    <img src="${img ? img : 'https://via.placeholder.com/80'}" width="100">
    <h4>${name}</h4>
    `;
    cart.appendChild(div);
}


window.onload = function () {
    loadRandomPlayers();
};

const loadRandomPlayers = () => {
    const container = document.getElementById("player-container");
    container.innerHTML = "";

    // 6 random players load করবে
    for (let i = 0; i < 6; i++) {
        fetch("https://www.thesportsdb.com/api/v1/json/123/randomplayer.php")
            .then(res => res.json())
            .then(data => {
                displaydata(data.players);
            });
    }
};