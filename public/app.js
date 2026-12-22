const $ = selector => document.querySelector(selector)
document.querySelectorAll('.branding').forEach(el => el.append($('#brand').content.cloneNode(true)))
const user = 'oleksandr@example.test'
const password = 'Post2027!'
$('#demo').onclick = () => {
  $('#email').value = user
  $('#password').value = password
  $('.primary').focus()
}
$('form').onsubmit = event => {
  event.preventDefault()
  if ($('#email').value !== user || $('#password').value !== password) {
    $('[role=alert]').textContent = 'Incorrect email or password.'
    return
  }
  sessionStorage.setItem('signedIn', 'yes')
  showMailbox()
}
$('#logout').onclick = () => {
  sessionStorage.removeItem('signedIn')
  location.reload()
}

// Local fixtures, newest first. Sent conversations display the recipient.
const messages = [
  [1,'Inbox','Mia Chen','Weekend in the mountains','10:42 AM','I found a cabin right by the trail. The owner can hold it for us until Friday.','The morning train arrives at 9:15. We could leave our bags at the cabin and hike up to the lake before lunch. Are you in?'],
  [2,'Inbox','Daniel Park','Design review notes','9:20 AM','The latest mockups are ready for a second look.','Please check the mobile layout before our call tomorrow.'],
  [3,'Inbox','Olivia Reed','A new coffee spot','8:05 AM','There’s a new coffee shop just around the corner from the office.','Let’s try the cinnamon rolls on Thursday.'],
  [4,'Inbox','Atlas Studio','December newsletter','Yesterday','This month we’re exploring the art of illustrated postcards.','Our winter collection features six artists from Ukraine.'],
  [5,'Inbox','Max Wilson','Team lunch','Mon','The table is booked for twelve thirty.','See you downstairs by the elevators.'],
  [6,'Inbox','Iryna Bondar','Your book is here','Sun','The travel guide arrived this morning.','I left it on your desk with a map of the old town.'],
  [7,'Sent','Nora Lane','Train tickets','Fri','I booked two seats by the window.','I’ll bring the tickets on Saturday.'],
  [8,'Sent','Liam West','Photos from Kyiv','Thu','I picked my favorite photos from our walk.','The sunset over the river was incredible.'],
  [9,'Archive','Studio North','Workshop registration','Wed','Your seat is confirmed.','Doors open at ten. Bring your sketchbook.']
].map(([id,box,name,title,time,intro,body]) => ({id,box,name,title,time,intro,body}))
const icons = {
  Inbox:'M3 13 6 5h12l3 8v6H3z M3 13h5l1 3h6l1-3h5',
  Starred:'M12 2 15 9 22 9 17 14 18 21 12 17 6 21 7 14 2 9 9 9Z',
  Sent:'M2 10 22 2l-8 20-4-8z M10 14 22 2',
  Archive:'M3 4h18v5H3z M5 9v11h14V9 M10 13h4'
}
const icon = name => '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"><path d="'+icons[name]+'"/></svg>'
const unread = new Set(JSON.parse(localStorage.getItem('unread') || '[1,2,4]'))
let folder = 'Inbox'
let selected = null
let onlyUnread = false
const starred = new Set(JSON.parse(localStorage.getItem('stars') || '[]'))
const inFolder = m => folder === 'Starred' ? starred.has(m.id) : m.box === folder
function starControl(m) {
  if (m.box !== 'Inbox') return ''
  const saved = starred.has(m.id)
  return `<button class="star" data-star="${m.id}" aria-pressed="${saved}"
    aria-label="${saved?'Unstar':'Star'} ${m.title}">${icon('Starred')}</button>`
}
function toggleStar(id) {
  if (starred.has(id)) {
    starred.delete(id)
    if (folder === 'Starred' && selected === id) selected = null
  } else {
    starred.add(id)
    localStorage.setItem('stars', JSON.stringify([...starred]))
  }
  render()
  const control = document.querySelector('[data-star="'+id+'"]')
  if (control) control.focus()
}
const badge = box => box === 'Starred' ? (starred.size || '') : messages.filter(m => m.box === box && unread.has(m.id)).length || ''
const initials = m => '<span class="initial c'+m.id%5+'">'+m.name.split(' ').map(s=>s[0]).join('')+'</span>'

function drawNavigation() {
  $('nav').innerHTML = Object.keys(icons).map(box =>
    '<button data-box="'+box+'" aria-current="'+(folder===box?'page':'false')+'">'+icon(box)+box+'<b>'+badge(box)+'</b></button>'
  ).join('')
  $('#folder').textContent = folder
}
function drawList() {
  const query = $('#search').value.trim().toLowerCase()
  const visible = messages.filter(m => inFolder(m) && (!onlyUnread || unread.has(m.id)) &&
    (m.name+' '+m.title).toLowerCase().includes(query))
  $('#all').setAttribute('aria-pressed', !onlyUnread)
  $('#unread').setAttribute('aria-pressed', onlyUnread)
  $('#list').innerHTML = visible.map(m => `
    <div class="row ${selected===m.id?'active':''}">
      <button class="message" data-open="${m.id}">
        ${initials(m)}
        <span class="info">
          <span class="line"><strong>${m.name}</strong><time>${m.time}</time></span>
          <span class="subject">${unread.has(m.id)?'<i aria-label="Unread"></i>':''}${m.title}</span>
          <span class="snippet">${m.intro}</span>
        </span>
      </button>
      ${starControl(m)}
    </div>`).join('') || '<p class="empty">No messages found.</p>'
}
function drawReader() {
  const m = messages.find(item => item.id === selected)
  $('article').classList.toggle('open', Boolean(m))
  $('article').innerHTML = m ? `
    <button id="back">← Back to list</button>
    <h2>${m.title}</h2>
    <div class="sender">${initials(m)}<div><strong>${m.name}</strong><small>${m.box==='Sent'?'Recipient':'To me'}</small></div><time>${m.time}</time></div>
    <p>Hi ${m.box==='Sent'?m.name.split(' ')[0]:'Sasha'},</p>
    <p>${m.intro}</p><p>${m.body}</p><p>Best,<br>${m.box==='Sent'?'Sasha':m.name.split(' ')[0]}</p>
    <button id="mark">${unread.has(m.id)?'Mark as read':'Mark as unread'}</button>` :
    '<div class="welcome"><img src="/cover.png" alt=""><h2>Select a message</h2><p>Choose an email to read it here.</p></div>'
}
function render() {
  drawNavigation()
  drawList()
  drawReader()
}
function setRead(id, read) {
  if (read) unread.delete(id)
  else unread.add(id)
  localStorage.setItem('unread', JSON.stringify([...unread]))
}
$('nav').onclick = event => {
  const button = event.target.closest('[data-box]')
  if (!button) return
  folder = button.dataset.box
  $('#search').value = ''
  selected = null
  onlyUnread = false
  render()
}
$('#list').onclick = event => {
  const star = event.target.closest('[data-star]')
  if (star) return toggleStar(Number(star.dataset.star))
  const button = event.target.closest('[data-open]')
  if (!button) return
  selected = Number(button.dataset.open)
  setRead(selected, true)
  render()
}
$('article').onclick = event => {
  if (event.target.id === 'back') selected = null
  else if (event.target.id === 'mark') setRead(selected, unread.has(selected))
  else return
  render()
}
function filter(value) {
  onlyUnread = value
  selected = null
  drawList()
  drawReader()
}
$('#search').oninput = () => filter(onlyUnread)
$('#all').onclick = () => filter(false)
$('#unread').onclick = () => filter(true)
function showMailbox() {
  $('#login').hidden = true
  $('#dashboard').hidden = false
  $('form').reset()
  render()
}
if (sessionStorage.getItem('signedIn')) showMailbox()
