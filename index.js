const message = document.getElementById("message")
const categoree = document.getElementById("categoree")
const checkbox = document.getElementById("checkbox")
const catalog = document.getElementById("catalog")
const supports = document.getElementById("supports")
const cods = document.getElementById("cods")
const search = document.getElementById("search")
const name = document.getElementById("name")
const description = document.getElementById("description")

const equipment = [
    { name: "Видеокамера", code: "V-31", categoree: "Видео", available: true, description: "Снимает видео в Full HD" },
    { name: "Штатив", code: "V-42", categoree: "Видео", available: false, description: "Устойчивая опора для камеры" },
    { name: "Рекордер", code: "A-24", categoree: "Аудио", available: false, description: "Записывает звук на карту памяти" },
    { name: "Светодиодная панель", code: "L-15", categoree: "Освещение", available: true, description: "Даёт мягкий постоянный свет" },
    { name: "Аккумулятор", code: "P-27", categoree: "Питание", available: false, description: "Питание для оборудования" }
]

function getVisibleEquipment() {
    return equipment.filter((item) => {
        const byCategory = categoree.value === "all" || item.categoree === categoree.value
        const byAvailable = !checkbox.checked || item.available
        return byCategory && byAvailable
    })
}

function render() {
    catalog.textContent = ""
    message.textContent = ""

    const items = getVisibleEquipment()

    if (items.length === 0) {
        const empty = document.createElement("p")
        empty.textContent = "Оборудование не найдено"
        catalog.append(empty)
        return
    }

    items.forEach((item) => {
        const row = document.createElement("div")
        row.className = "row"

        let status
        if (item.available) {
            status = "В наличии"
        } else {
            status = "Выдано"
        }

        row.textContent = item.name + " (" + item.categoree + "). " + item.code + ". " + status + "."

        catalog.append(row)
    })
}

categoree.addEventListener("change", render)
checkbox.addEventListener("change", render)

supports.addEventListener("click", () => {
    const items = getVisibleEquipment()

    if (items.length === 0) {
        message.textContent = "Оборудование не найдено"
    } else {
        message.textContent = items.map((item) => item.name).join(", ")
    }
})

search.addEventListener("click", () => {
    const query = cods.value.trim()
    const found = equipment.find((item) => item.code === query)

    if (found) {
        name.textContent = found.name
        description.textContent = found.description
    } else {
        name.textContent = ""
        description.textContent = "Предмет с таким кодом не найден"
    }
})

render()