/* Software Mágico — Telas (parte 1): Dashboard, Calendário, Contratos, Cardápios */
window.VIEWS = window.VIEWS || {};

/* ---------------- DASHBOARD ---------------- */
window.VIEWS.dashboard = () => `
  <div class="page-head">
    <div>
      <div class="hi"><svg class="ico"><use href="#i-sparkle"/></svg> Olá, Marina — bom te ver por aqui!</div>
      <h1>Visão geral do buffet</h1>
    </div>
    <div class="page-actions">
      <button class="btn btn-secondary"><svg class="ico"><use href="#i-download"/></svg> Relatório</button>
      <button class="btn btn-primary" data-go="contratos"><svg class="ico"><use href="#i-plus"/></svg> Novo contrato</button>
    </div>
  </div>

  <div class="stat-grid">
    <div class="card card-pad card-hover stat">
      <div class="row" style="justify-content:space-between"><div class="stat-ico ico-rosa"><svg class="ico"><use href="#i-party"/></svg></div><span class="stat-trend trend-up"><svg class="ico" style="width:14px;height:14px"><use href="#i-trendUp"/></svg> +12%</span></div>
      <div><div class="stat-value">18</div><div class="stat-label">Festas este mês</div></div>
    </div>
    <div class="card card-pad card-hover stat">
      <div class="row" style="justify-content:space-between"><div class="stat-ico ico-gold"><svg class="ico"><use href="#i-card"/></svg></div><span class="stat-trend trend-up"><svg class="ico" style="width:14px;height:14px"><use href="#i-trendUp"/></svg> +8%</span></div>
      <div><div class="stat-value">R$ 142,5<span style="font-size:1.1rem;color:var(--ink-2)">k</span></div><div class="stat-label">Faturamento do mês</div></div>
    </div>
    <div class="card card-pad card-hover stat">
      <div class="row" style="justify-content:space-between"><div class="stat-ico ico-roxo"><svg class="ico"><use href="#i-contract"/></svg></div><span class="badge badge-roxo">27 ativos</span></div>
      <div><div class="stat-value">27</div><div class="stat-label">Contratos ativos</div></div>
    </div>
    <div class="card card-pad card-hover stat">
      <div class="row" style="justify-content:space-between"><div class="stat-ico ico-green"><svg class="ico"><use href="#i-calendar"/></svg></div><span class="stat-trend trend-up"><svg class="ico" style="width:14px;height:14px"><use href="#i-trendUp"/></svg> +5%</span></div>
      <div><div class="stat-value">86%</div><div class="stat-label">Ocupação dos sábados</div></div>
    </div>
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="card-head"><div class="card-title">Próximas festas</div><button class="btn btn-ghost btn-sm" data-go="calendario">Ver agenda <svg class="ico"><use href="#i-chevronRight"/></svg></button></div>
      <div class="table-wrap" style="border:none;border-radius:0">
        <table class="tbl">
          <thead><tr><th>Aniversariante</th><th>Data &amp; hora</th><th>Pacote</th><th class="num">Conv.</th><th>Status</th></tr></thead>
          <tbody>
            ${row('V','var(--rosa)','var(--rosa-300)','Valentina, 6 anos','Tema Princesas','Sáb 07/06 · 15h','rosa','Encantado','45','sucesso','Confirmada')}
            ${row('T','var(--roxo)','var(--roxo-700)','Théo, 4 anos','Tema Dinossauros','Sáb 07/06 · 19h','gold','Mágico','60','alerta','Pgto pendente')}
            ${row('H','var(--dourado)','#d99127','Helena, 1 ano','Jardim Encantado','Dom 08/06 · 16h','rosa','Sonho','30','sucesso','Confirmada')}
            ${row('L','var(--rosa-700)','var(--roxo)','Lucas, 8 anos','Super-heróis','Sex 13/06 · 18h','gold','Mágico','55','neutro','Em proposta')}
          </tbody>
        </table>
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:var(--e-6)">
      <div class="card">
        <div class="card-head"><div class="card-title">Ocupação da semana</div></div>
        <div class="occ">
          ${occ('SEG',20)}${occ('TER',35)}${occ('QUA',30)}${occ('QUI',55)}${occ('SEX',75)}${occ('SÁB',100,true)}${occ('DOM',80)}
        </div>
      </div>
      <div class="card">
        <div class="card-head"><div class="card-title">Manutenções</div><span class="badge badge-alerta">3 abertas</span></div>
        <div class="list">
          ${maint('ico-rosa','Brinquedão — tela rasgada','Salão de festas · prioridade alta','perigo','Urgente')}
          ${maint('ico-gold','Ar-condicionado · Salão 2','Aguardando técnico','alerta','Em curso')}
          ${maint('ico-roxo','Máquina de algodão-doce','Revisão preventiva','neutro','Agendada')}
        </div>
      </div>
    </div>
  </div>`;

function row(in_,c1,c2,name,theme,when,pk,pkl,conv,st,stl){
  return `<tr>
    <td><div class="cell-lead"><div class="avatar avatar-sm" style="background:linear-gradient(135deg,${c1},${c2})">${in_}</div><div><div class="strong">${name}</div><div class="muted" style="font-size:var(--t-xs)">${theme}</div></div></div></td>
    <td class="num">${when}</td><td><span class="badge badge-${pk}">${pkl}</span></td><td class="num strong">${conv}</td>
    <td><span class="badge badge-${st}"><span class="dot"></span> ${stl}</span></td></tr>`;
}
function occ(d,v,full){ return `<div class="occ-row"><span class="d">${d}</span><div class="bar ${full?'full':''}"><span style="width:${v}%"></span></div><span class="pct">${v}%</span></div>`; }
function maint(ic,t,s,st,stl){ return `<div class="list-item"><div class="stat-ico ${ic}" style="width:36px;height:36px"><svg class="ico" style="width:18px;height:18px"><use href="#i-wrench"/></svg></div><div style="flex:1"><div class="ttl">${t}</div><div class="sub">${s}</div></div><span class="badge badge-${st}">${stl}</span></div>`; }

/* ---------------- CALENDÁRIO ---------------- */
window.VIEWS.calendario = () => {
  const dow = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
  // junho 2026 começa numa segunda (1 = seg). offset domingo-início: 1
  const events = {
    6:[['ev-rosa','15h Valentina'],['ev-gold','19h Théo']], 7:[['ev-rosa','16h Helena']],
    13:[['ev-gold','18h Lucas']], 14:[['ev-roxo','15h Antônia'],['ev-rosa','19h Davi']],
    20:[['ev-rosa','16h Manu'],['ev-gold','20h Bento'],['ev-roxo','14h Liz']],
    21:[['ev-rosa','17h Cecília']], 27:[['ev-gold','15h Pedro'],['ev-rosa','19h Aurora']], 28:[['ev-roxo','16h Noah']],
  };
  let cells = '';
  for(let i=0;i<3;i++) cells += `<div class="cal-cell out"><span class="dn">${28+i}</span></div>`;
  for(let d=1;d<=30;d++){
    const evs = events[d]||[];
    const evHtml = evs.slice(0,2).map(e=>`<span class="ev ${e[0]}">${e[1]}</span>`).join('') + (evs.length>2?`<span class="ev-more">+${evs.length-2} festa(s)</span>`:'');
    cells += `<div class="cal-cell ${d===2?'today':''}"><span class="dn">${d}</span>${evHtml}</div>`;
  }
  for(let i=1;i<=4;i++) cells += `<div class="cal-cell out"><span class="dn">${i}</span></div>`;
  return `
  <div class="page-head">
    <div><div class="hi"><svg class="ico"><use href="#i-calendar"/></svg> Agenda de festas</div><h1>Calendário</h1></div>
    <div class="page-actions">
      <div class="seg"><button aria-selected="true">Mês</button><button>Semana</button><button>Dia</button></div>
      <button class="btn btn-primary"><svg class="ico"><use href="#i-plus"/></svg> Agendar festa</button>
    </div>
  </div>
  <div class="cal">
    <div class="cal-head">
      <div class="cal-nav">
        <button class="btn btn-secondary btn-icon btn-sm"><svg class="ico" style="transform:rotate(180deg)"><use href="#i-chevronRight"/></svg></button>
        <span class="cal-month">Junho de 2026</span>
        <button class="btn btn-secondary btn-icon btn-sm"><svg class="ico"><use href="#i-chevronRight"/></svg></button>
      </div>
      <div class="row gap-3" style="flex-wrap:wrap">
        <span class="badge badge-rosa"><span class="dot"></span> Encantado/Sonho</span>
        <span class="badge badge-gold"><span class="dot"></span> Mágico</span>
        <span class="badge badge-roxo"><span class="dot"></span> Premium</span>
      </div>
    </div>
    <div class="cal-grid">${dow.map(d=>`<div class="cal-dow">${d}</div>`).join('')}${cells}</div>
  </div>`;
};

/* ---------------- CONTRATOS ---------------- */
window.VIEWS.contratos = () => {
  const data = [
    ['#2381','Mariana Souza','Valentina, 6 anos','Encantado','rosa','07/06/2026','Confirmada','sucesso','8.450'],
    ['#2382','Rafael Lima','Théo, 4 anos','Mágico','gold','07/06/2026','Pgto pendente','alerta','11.200'],
    ['#2383','Juliana Reis','Helena, 1 ano','Sonho','rosa','08/06/2026','Confirmada','sucesso','6.100'],
    ['#2384','Carlos Nunes','Lucas, 8 anos','Mágico','gold','13/06/2026','Em proposta','neutro','10.800'],
    ['#2385','Beatriz Alves','Antônia, 3 anos','Premium','roxo','14/06/2026','Confirmada','sucesso','15.300'],
    ['#2386','Diego Martins','Davi, 5 anos','Encantado','rosa','14/06/2026','Cancelada','perigo','—'],
  ];
  return `
  <div class="page-head">
    <div><div class="hi"><svg class="ico"><use href="#i-contract"/></svg> 27 contratos ativos</div><h1>Contratos</h1></div>
    <div class="page-actions"><button class="btn btn-secondary"><svg class="ico"><use href="#i-download"/></svg> Exportar</button><button class="btn btn-primary"><svg class="ico"><use href="#i-plus"/></svg> Novo contrato</button></div>
  </div>
  <div class="stat-grid">
    ${mini('ico-green','Confirmados','19')}${mini('ico-gold','Pagamento pendente','5')}${mini('ico-roxo','Em proposta','3')}${mini('ico-rosa','Valor em carteira','R$ 318k')}
  </div>
  <div class="toolbar">
    <div class="input-icon grow"><svg class="ico"><use href="#i-search"/></svg><input class="input" placeholder="Buscar por cliente, contrato ou aniversariante…"></div>
    <button class="chip-filter on">Todos</button>
    <button class="chip-filter">Confirmados</button>
    <button class="chip-filter">Pendentes</button>
    <button class="chip-filter"><svg class="ico"><use href="#i-filter"/></svg> Filtros</button>
  </div>
  <div class="table-wrap">
    <table class="tbl">
      <thead><tr><th>Contrato</th><th>Cliente</th><th>Festa</th><th>Pacote</th><th>Data</th><th>Status</th><th class="num">Valor (R$)</th><th></th></tr></thead>
      <tbody>
        ${data.map(d=>`<tr>
          <td class="mono strong">${d[0]}</td>
          <td>${d[1]}</td>
          <td class="muted">${d[2]}</td>
          <td><span class="badge badge-${d[4]}">${d[3]}</span></td>
          <td class="num">${d[5]}</td>
          <td><span class="badge badge-${d[7]}"><span class="dot"></span> ${d[6]}</span></td>
          <td class="num strong">${d[8]}</td>
          <td><button class="btn btn-ghost btn-icon btn-sm"><svg class="ico"><use href="#i-more"/></svg></button></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
};
function mini(ic,label,val){ return `<div class="card card-pad stat"><div class="stat-ico ${ic}"><svg class="ico"><use href="#i-card"/></svg></div><div><div class="stat-value" style="font-size:1.7rem">${val}</div><div class="stat-label">${label}</div></div></div>`; }

/* ---------------- CARDÁPIOS ---------------- */
window.VIEWS.cardapios = () => {
  const pkgs = [
    ['Sonho','linear-gradient(135deg,#E68BAA,var(--rosa))','89','30',['Buffet de salgados (12 tipos)','Mesa de doces finos','Bolo cenográfico 2 andares','Refrigerante e suco à vontade','2h de festa + 30min montagem'], null],
    ['Encantado','linear-gradient(135deg,var(--rosa),var(--rosa-700))','129','45',['Tudo do Sonho, e mais:','Brinquedão e cama elástica','Recreação com 2 monitores','Mesa decorada do tema','Carrinho de pipoca + algodão-doce'], 'Popular'],
    ['Mágico','linear-gradient(135deg,var(--dourado),#d99127)','179','60',['Tudo do Encantado, e mais:','Personagem vivo (1h)','Open bar de açaí','Cabine de fotos','Lembrancinhas personalizadas'], null],
    ['Premium','linear-gradient(135deg,var(--roxo),var(--roxo-700))','249','80',['Tudo do Mágico, e mais:','Decoração premium completa','Maquiagem artística infantil','Show de bolhas + mágico','Cerimonialista dedicada'], 'Top'],
  ];
  return `
  <div class="page-head">
    <div><div class="hi"><svg class="ico"><use href="#i-menu"/></svg> Pacotes e itens do buffet</div><h1>Cardápios</h1></div>
    <div class="page-actions"><button class="btn btn-secondary"><svg class="ico"><use href="#i-card"/></svg> Itens avulsos</button><button class="btn btn-primary"><svg class="ico"><use href="#i-plus"/></svg> Novo pacote</button></div>
  </div>
  <div class="pkg-grid">
    ${pkgs.map(p=>`
      <div class="card pkg card-hover">
        <div class="pkg-top" style="background:${p[1]}">
          ${p[5]?`<span class="badge badge-solid tag" style="background:rgba(255,255,255,.25);backdrop-filter:blur(4px)">${p[5]}</span>`:''}
          <h3>${p[0]}</h3>
          <div class="pr">R$ ${p[2]}<small> /convidado</small></div>
          <div style="font-size:var(--t-sm);opacity:.9;margin-top:8px;font-weight:700">a partir de ${p[3]} convidados</div>
        </div>
        <div class="pkg-body">
          ${p[4].map(f=>`<div class="pkg-feat"><svg class="ico"><use href="#i-check"/></svg> ${f}</div>`).join('')}
        </div>
        <div class="pkg-foot"><button class="btn btn-secondary btn-block">Editar pacote</button></div>
      </div>`).join('')}
  </div>`;
};
