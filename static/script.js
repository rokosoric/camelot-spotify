async function getFact() {
    const res = await fetch("/catfact");
    const data = await res.json();
    document.getElementById("fact").innerText = data.fact;
}

