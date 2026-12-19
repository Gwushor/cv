import{a as e,c as t,i as n,n as r,r as i,s as a,t as o}from"./data-Cn2jhhoP.js";var s=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),c=3,l=a.map(e=>{let t=e.points.slice(0,c).map(e=>`<li>${s(e.text)}</li>`).join(``);return`
      <article class="job">
        <div class="job-head">
          <span class="job-title">${s(e.title)}</span>
          <span class="job-period">${s(e.period)}</span>
        </div>
        <p class="job-co">${s(e.company)} — ${s(e.blurb)} · ${s(e.stack.join(`, `))}</p>
        ${t?`<ul>${t}</ul>`:``}
      </article>`}).join(``),u=t.map(e=>`<div class="skill-row"><span class="skill-label">${s(e.label)}</span><span class="skill-items">${s(e.items.join(`, `))}</span></div>`).join(``);document.querySelector(`#sheet`).innerHTML=`
  <header>
    <h1>${s(e.name)}</h1>
    <p class="headline">${s(e.headline)}</p>
    <p class="contacts">
      ${s(e.email)} · ${s(e.phone)} · ${s(e.telegram.label)} ·
      ${s(e.github.label)} · ${s(e.site.label)}
    </p>
    <p class="contacts dim">${s(e.place)}</p>
  </header>

  <section>
    <h2>Summary</h2>
    <p>${s(e.summary)} ${s(e.proof)}</p>
  </section>

  <section>
    <h2>Skills</h2>
    ${u}
  </section>

  <section>
    <h2>Experience</h2>
    ${l}
  </section>

  <section class="two">
    <div>
      <h2>Education</h2>
      ${o.map(e=>`<p class="edu"><span>${s(e.school)}</span><span class="dim">${s(e.degree)}, ${s(e.year)}</span></p>`).join(``)}
    </div>
    <div>
      <h2>Languages</h2>
      <p class="edu"><span>${s(n.map(e=>`${e.name} — ${e.level}`).join(` · `))}</span></p>
      <p class="dim small">${s(r.join(` `))}</p>
      <p class="dim small"><strong>${s(i.label)}:</strong> ${s(i.text)}</p>
    </div>
  </section>
`;