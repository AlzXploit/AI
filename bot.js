const pertanyaan = document.getElementById("pertanyaan")
const jawaban = document.getElementById("jawaban")
const loaders = document.getElementById("loaders")
const container = document.getElementsByClassName("container")
let init = 0
const botSay = (data) => {
    return [
        "Hallo.. perkenalkan saya Eja Ai... Siapa nama kamu?..",
        `Halloo.. ${data?.nama}, berapa usia kamu?..`,
        `Ohh.. usia kamu ${data?.usia}, Hobi kamu apa?..`,
        `Waww.. Hobi aku juga ${data?.hobi} sama kaya kamu, BTW kamu punya pacar gak?..`,
        `ohhh kamuu ${data?.pacar} pacar okedeh.. udahan yaa soalnya aku masih bego hehe...`
    ]
}
pertanyaan.innerHTML = botSay()[0]
let usersData = []
function botStart() {
    if (jawaban.value.length < 1) return alert("Jawaban tidak boleh kosong!!!")
    init++
    if (init === 1) {
        (botDelay({ nama: jawaban.value }))
    } else if (init === 2) {
        (botDelay({ usia: jawaban.value }))
    } else if (init === 3) {
        (botDelay({ hobi: jawaban.value }))
    } else if (init === 4) {
        (botDelay({ pacar: jawaban.value }))
    } else if (init === 5) {
        finishing()
    } else {
        botEnd()
    }
}
function botDelay(jawabanUser) {
    loaders.style.display = "block"
    container[0].style.filter = "blur(8px"
    setTimeout(() => {
        pertanyaan.innerHTML = botSay(jawabanUser)[init]
        loaders.style.display = "none"
        container[0].style.filter = "none"
    }, [1000])
    usersData.push(jawaban.value)
    jawaban.value = ""
}
function finishing() {
    pertanyaan.innerHTML = `Makasih yaa ${usersData[0]}... udah mampir ke Eja AI, Mohon maaf Jika saya tidak memuaskan, karena saya tidak di buat untuk PINTAR...`
    jawaban.value = "BTW Fahreja Ganteng Banget"
}
function botEnd() {
    alert(`terimakasih ${usersData[0]}`)
    window.location.reload()

}