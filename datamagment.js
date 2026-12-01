//git my data from my file and export it varble
export async function fetchfile() {
    let data = await fetch('plants.json')
    data = await data.json()
    return data
}