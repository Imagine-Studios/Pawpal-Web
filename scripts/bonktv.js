const $ = s => document.querySelector(s)
const en = document.documentElement.lang === 'en'
const cast = [
 ['Rookie','Se toma cada ronda muy en serio. Si gana, te dedica un guiño.','Takes every round seriously. Watch for the wink when he wins.'],
 ['Foamy','Le tiemblan las pupilas cuando va perdiendo. Cuando gana, es el primer sorprendido.','His pupils shake when he’s losing. Nobody is more surprised when he wins.'],
 ['Cabezón','Te saca la lengua antes del primer golpe. Si gana, la saca todavía más.','Sticks his tongue out before the first swing. Even further if he wins.'],
 ['Hinchable','Se ríe con los ojos cerrados. Solo se le desinfla la sonrisa cuando pierde.','Laughs with eyes shut. Only a loss can deflate that smile.']
]
cast.forEach(([name,es,english],i) => {
  const b = document.createElement('button')
  b.innerHTML = '<img alt="'+name+'" src="/assets/bonktv/0'+(6+i)+'.webp">'
  b.onclick = () => {
    $('#portrait').src = b.firstChild.src
    $('#name').textContent = name
    $('#bio').textContent = en ? english : es
    for(const item of $('#choices').children) item.setAttribute('aria-pressed',String(item===b))
  }
  $('#choices').append(b)
})
$('#choices button').click()
const modal = $('dialog'), video = $('video')
$('.watch').onclick = () => {modal.showModal();video.play().catch(()=>{})}
modal.onclose = () => video.pause()
modal.onclick = e => {if(e.target===modal) modal.close()}
