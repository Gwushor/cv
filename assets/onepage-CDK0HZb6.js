import{a as e,i as t,n,o as r,r as i,s as a,t as o}from"./data-3OYQRDYF.js";var s=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),c=3,l=3,u=r.map(e=>{let t=e.points.slice(0,c).map(e=>`<li>${s(e.text)}</li>`).join(``);return`
      <article class="job">
        <div class="job-head">
          <span class="job-title">${s(e.title)}</span>
          <span class="job-period">${s(e.period)}</span>
        </div>
        <p class="job-co">${s(e.company)} · ${s(e.stack.join(`, `))}</p>
        ${t?`<ul>${t}</ul>`:``}
      </article>`}).join(``),d=e.slice(0,l).map(e=>`<li><span class="proj-name">${s(e.name)}</span> — ${s(e.short)} <span class="url">${s(e.href.replace(`https://`,``))}</span></li>`).join(``),f=a.map(e=>`<div class="skill-row"><span class="skill-label">${s(e.label)}</span><span class="skill-items">${s(e.items.join(`, `))}</span></div>`).join(``);document.querySelector(`#sheet`).innerHTML=`
  <header>
    <h1>${s(t.name)}</h1>
    <p class="headline">${s(t.headline)}</p>
    <p class="contacts">
      ${s(t.email)} · ${s(t.phone)} · ${s(t.telegram.label)} ·
      ${s(t.github.label)} · ${s(t.site.label)}
    </p>
    <p class="contacts dim">${s(t.place)}</p>
  </header>

  <section>
    <h2>Summary</h2>
    <p>${s(t.summary)} ${s(t.proof)}</p>
  </section>

  <section>
    <h2>Skills</h2>
    ${f}
  </section>

  <section>
    <h2>Experience</h2>
    ${u}
  </section>

  <section>
    <h2>Projects</h2>
    <ul class="projects">${d}</ul>
  </section>

  <section class="two">
    <div>
      <h2>Education</h2>
      ${o.map(e=>`<p class="edu"><span>${s(e.school)}</span><span class="dim">${s(e.degree)}, ${s(e.year)}</span></p>`).join(``)}
    </div>
    <div>
      <h2>Languages</h2>
      <p class="edu"><span>${s(i.map(e=>`${e.name} — ${e.level}`).join(` · `))}</span></p>
      <p class="dim small">${s(n.join(` `))}</p>
    </div>
  </section>
`;