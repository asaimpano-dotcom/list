const put = document.getElementById('input'), add = document.getElementById('butt'), edit = document.getElementById('edi'), list = document.getElementById('it');
let sel = null;
list.onclick = e => e.target.tagName === 'LI' && (sel = e.target);
add.onclick = _ => { const v = put.value.trim(); if (!v) return; sel ? (sel.textContent = v, sel = null) : (function () { const li = document.createElement('li'); li.style.fontFamily = 'fantasy'; li.textContent = v; list.appendChild(li) })(); put.value = '' }
edit.onclick = _ => sel && (put.value = sel.textContent, put.focus())
