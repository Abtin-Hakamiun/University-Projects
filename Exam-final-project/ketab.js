let books = []
let filter = "all"
let query = ""

const form = document.getElementById("form")
const title = document.getElementById("title")
const author = document.getElementById("author")
const search = document.getElementById("search")
const list = document.getElementById("list")
const fBtns = document.querySelectorAll(".f")

const labels = {
  want: "می‌خواهم بخوانم",
  reading: "در حال خواندن",
  done: "خوانده شده"
}

const next = {
  want: "reading",
  reading: "done",
  done: "want"
}

function render() {
  document.getElementById("c-want").textContent = books.filter(b => b.status == "want").length
  document.getElementById("c-read").textContent = books.filter(b => b.status == "reading").length
  document.getElementById("c-done").textContent = books.filter(b => b.status == "done").length

  const q = query.trim().toLowerCase()
  const shown = books.filter(b =>
    (filter == "all" || b.status == filter) &&
    (b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q))
  )

  list.innerHTML = shown.map(b => `
    <div class="item">
      <span class="badge ${b.status}">${labels[b.status]}</span>
      <div class="row">
        <div>
          <b>${b.title}</b>
          <div class="author">${b.author}</div>
        </div>
        <div class="acts" data-id="${b.id}">
          <button class="change">تغییر وضعیت</button>
          <button class="del">حذف</button>
        </div>
      </div>
    </div>
  `).join("")
}

form.addEventListener("submit", e => {
  e.preventDefault()
  const t = title.value.trim()
  const a = author.value.trim()
  if (!t || !a) return
  books.push({ id: Date.now(), title: t, author: a, status: "want" })
  form.reset()
  render()
})

list.addEventListener("click", e => {
  const box = e.target.closest(".acts")
  if (!box) return
  const id = Number(box.dataset.id)
  if (e.target.classList.contains("del")) books = books.filter(b => b.id != id)
  if (e.target.classList.contains("change")) {
    const b = books.find(x => x.id == id)
    if (b) b.status = next[b.status]
  }
  render()
})

fBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    fBtns.forEach(x => x.classList.remove("active"))
    btn.classList.add("active")
    filter = btn.dataset.f
    render()
  })
})

search.addEventListener("input", e => {
  query = e.target.value
  render()
})

render()
