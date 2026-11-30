//git my data from my file and export it varble
export async function fetchfile() {
    let data = await fetch('plants-6b0d32d85833e672994559.json')
    data = await data.json()
    return data
}