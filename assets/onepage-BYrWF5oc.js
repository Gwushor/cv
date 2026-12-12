import{i as e,n as t,o as n,r,s as i,t as a}from"./data-DHikZEA6.js";var o=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),s=3,c=n.map(e=>{let t=e.points.slice(0,s).map(e=>`<li>${o(e.text)}</li>`).join(``);return`
      <article class="job">
        <div class="job-head">
          <span class="job-title">${o(e.title)}</span>
          <span class="job-period">${o(e.period)}</span>
        </div>
        <p class="job-co">${o(e.company)} — ${o(e.blurb)} · ${o(e.stack.join(`, `))}</p>
        ${t?`<ul>${t}</ul>`:``}
      </article>`}).join(``),l=i.map(e=>`<div class="skill-row"><span class="skill-label">${o(e.label)}</span><span class="skill-items">${o(e.items.join(`, `))}</span></div>`).join(``);document.querySelector(`#sheet`).innerHTML=`
  <header>
    <h1>${o(e.name)}</h1>
    <p class="headline">${o(e.headline)}</p>
    <p class="contacts">
      ${o(e.email)} · ${o(e.phone)} · ${o(e.telegram.label)} ·
      ${o(e.github.label)} · ${o(e.site.label)}
    </p>
    <p class="contacts dim">${o(e.place)}</p>
  </header>

  <section>
    <h2>Summary</h2>
    <p>${o(e.summary)} ${o(e.proof)}</p>
  </section>

  <section>
    <h2>Skills</h2>
    ${l}
  </section>

  <section>
    <h2>Experience</h2>
    ${c}
  </section>

  <section class="two">
    <div>
      <h2>Education</h2>
      ${a.map(e=>`<p class="edu"><span>${o(e.school)}</span><span class="dim">${o(e.degree)}, ${o(e.year)}</span></p>`).join(``)}
    </div>
    <div>
      <h2>Languages</h2>
      <p class="edu"><span>${o(r.map(e=>`${e.name} — ${e.level}`).join(` · `))}</span></p>
      <p class="dim small">${o(t.join(` `))}</p>
    </div>
  </section>
`;