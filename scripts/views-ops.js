/* Software Mágico — Telas (parte 2): Layout de Mesas, Usuários, Manutenções, Configurações */
window.VIEWS = window.VIEWS || {};

/* ---------------- LAYOUT DE MESAS ---------------- */
window.VIEWS.mesas = () => `
  <div class="page-head">
    <div><div class="hi"><svg class="ico"><use href="#i-tables"/></svg> Festa da Valentina · Salão Principal</div><h1>Layout de Mesas</h1></div>
    <div class="page-actions">
      <button class="btn btn-secondary"><svg class="ico"><use href="#i-download"/></svg> Exportar planta</button>
      <button class="btn btn-primary"><svg class="ico"><use href="#i-check"/></svg> Salvar layout</button>
    </div>
  </div>
  <div class="floor-wrap">
    <div class="floor">
      <div class="stage" style="left:50%;top:18px;transform:translateX(-50%);width:200px;height:54px">🎤 Palco / Decoração</div>
      <div class="zone" style="left:24px;top:110px;width:300px;height:150px"><span class="zl">Área kids</span></div>
      <div class="tbl-kids" style="left:70px;top:160px">Mesa kids · 10</div>
      <div class="tbl-kids" style="left:200px;top:160px">Mesa kids · 10</div>
      <div class="tbl-round" style="right:60px;top:120px">8</div>
      <div class="tbl-round" style="right:170px;top:130px">8</div>
      <div class="tbl-round gold" style="right:90px;top:230px">10</div>
      <div class="tbl-round" style="left:90px;bottom:50px">8</div>
      <div class="tbl-round roxo" style="left:230px;bottom:40px">12</div>
      <div class="tbl-round" style="right:200px;bottom:50px">8</div>
      <div class="tbl-round gold" style="right:70px;bottom:60px">10</div>
    </div>
    <div class="palette">
      <div class="card card-pad" style="margin-bottom:var(--e-4)">
        <div class="sub" style="margin-bottom:12px">Resumo</div>
        <div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="muted" style="font-size:var(--t-sm)">Mesas</span><b>9</b></div>
        <div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="muted" style="font-size:var(--t-sm)">Lugares</span><b>82</b></div>
        <div class="row" style="justify-content:space-between"><span class="muted" style="font-size:var(--t-sm)">Confirmados</span><b style="color:var(--sucesso)">45</b></div>
      </div>
      <div class="sub" style="margin-bottom:12px">Arraste para a planta</div>
      <div class="pal-item"><div class="pal-ico" style="background:var(--rosa-claro);color:var(--rosa-700)">8</div><div><div class="ttl" style="font-weight:700;font-size:var(--t-sm)">Mesa redonda</div><div class="sub" style="font-size:var(--t-xs);color:var(--ink-2)">8 lugares</div></div></div>
      <div class="pal-item"><div class="pal-ico" style="background:var(--dourado-veu);color:var(--dourado-700)">10</div><div><div class="ttl" style="font-weight:700;font-size:var(--t-sm)">Mesa grande</div><div class="sub" style="font-size:var(--t-xs);color:var(--ink-2)">10–12 lugares</div></div></div>
      <div class="pal-item"><div class="pal-ico" style="background:var(--roxo-veu);color:var(--roxo-700)"><svg class="ico"><use href="#i-cake"/></svg></div><div><div class="ttl" style="font-weight:700;font-size:var(--t-sm)">Mesa kids</div><div class="sub" style="font-size:var(--t-xs);color:var(--ink-2)">10 crianças</div></div></div>
    </div>
  </div>`;

/* ---------------- USUÁRIOS ---------------- */
window.VIEWS.usuarios = () => {
  const users = [
    ['MA','linear-gradient(135deg,var(--roxo),var(--rosa))','Marina Alves','marina@mundomagico.com','Gerente','rosa',true,'Agora'],
    ['RC','linear-gradient(135deg,var(--rosa),var(--rosa-300))','Renata Costa','renata@mundomagico.com','Coordenadora','roxo',true,'Há 5 min'],
    ['JP','linear-gradient(135deg,var(--dourado),#d99127)','João Pedro','joao@mundomagico.com','Vendas','gold',true,'Há 1 h'],
    ['FL','linear-gradient(135deg,var(--roxo-700),var(--roxo))','Fernanda Luz','fernanda@mundomagico.com','Recreação','neutro',false,'Ontem'],
    ['BS','linear-gradient(135deg,var(--rosa-700),var(--roxo))','Bruno Santos','bruno@mundomagico.com','Manutenção','neutro',false,'Há 3 dias'],
  ];
  return `
  <div class="page-head">
    <div><div class="hi"><svg class="ico"><use href="#i-users"/></svg> Equipe · Mundo Mágico Campinas</div><h1>Usuários</h1></div>
    <div class="page-actions"><button class="btn btn-primary"><svg class="ico"><use href="#i-plus"/></svg> Convidar pessoa</button></div>
  </div>
  <div class="table-wrap">
    <table class="tbl">
      <thead><tr><th>Pessoa</th><th>E-mail</th><th>Função</th><th>Atividade</th><th>Status</th><th></th></tr></thead>
      <tbody>
        ${users.map(u=>`<tr>
          <td><div class="cell-lead"><div class="av-wrap"><div class="avatar" style="background:${u[1]}">${u[0]}</div><span class="av-status ${u[6]?'av-online':'av-off'}"></span></div><div class="strong">${u[2]}</div></div></td>
          <td class="muted mono" style="font-size:var(--t-xs)">${u[3]}</td>
          <td><span class="badge badge-${u[5]}">${u[4]}</span></td>
          <td class="muted">${u[7]}</td>
          <td><span class="badge ${u[6]?'badge-sucesso':'badge-neutro'}"><span class="dot"></span> ${u[6]?'Online':'Offline'}</span></td>
          <td><button class="btn btn-ghost btn-icon btn-sm"><svg class="ico"><use href="#i-more"/></svg></button></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
};

/* ---------------- MANUTENÇÕES ---------------- */
window.VIEWS.manutencoes = () => {
  const t = (title,meta,pr,prl,who) => `<div class="ticket"><div class="tt">${title}</div><div class="tm">${meta}</div><div class="tf"><span class="badge badge-${pr}">${prl}</span><div class="avatar avatar-sm" style="background:linear-gradient(135deg,var(--roxo),var(--rosa))">${who}</div></div></div>`;
  return `
  <div class="page-head">
    <div><div class="hi"><svg class="ico"><use href="#i-wrench"/></svg> Equipamentos e instalações</div><h1>Manutenções</h1></div>
    <div class="page-actions"><button class="btn btn-primary"><svg class="ico"><use href="#i-plus"/></svg> Abrir chamado</button></div>
  </div>
  <div class="board">
    <div class="col">
      <div class="col-head"><span class="dot" style="width:9px;height:9px;border-radius:50%;background:var(--perigo)"></span> Abertas <span class="badge badge-neutro cnt">3</span></div>
      ${t('Brinquedão — tela rasgada','Salão de festas · aberto há 2 dias','perigo','Urgente','BS')}
      ${t('Lâmpada queimada · recepção','Reportado pela recreação','alerta','Média','FL')}
      ${t('Vazamento na pia da copa','Cozinha de apoio','alerta','Média','BS')}
    </div>
    <div class="col">
      <div class="col-head"><span class="dot" style="width:9px;height:9px;border-radius:50%;background:var(--dourado)"></span> Em andamento <span class="badge badge-neutro cnt">2</span></div>
      ${t('Ar-condicionado · Salão 2','Técnico agendado p/ hoje 14h','alerta','Em curso','BS')}
      ${t('Máquina de algodão-doce','Revisão preventiva mensal','neutro','Agendada','BS')}
    </div>
    <div class="col">
      <div class="col-head"><span class="dot" style="width:9px;height:9px;border-radius:50%;background:var(--sucesso)"></span> Concluídas <span class="badge badge-neutro cnt">2</span></div>
      ${t('Som do salão principal','Resolvido em 28/05','sucesso','Concluída','BS')}
      ${t('Pintura mural da entrada','Resolvido em 24/05','sucesso','Concluída','FL')}
    </div>
  </div>`;
};

/* ---------------- CONFIGURAÇÕES ---------------- */
window.VIEWS.configuracoes = () => `
  <div class="page-head">
    <div><div class="hi"><svg class="ico"><use href="#i-settings"/></svg> Preferências do buffet</div><h1>Configurações</h1></div>
    <div class="page-actions"><button class="btn btn-ghost">Descartar</button><button class="btn btn-primary"><svg class="ico"><use href="#i-check"/></svg> Salvar alterações</button></div>
  </div>
  <div class="set-grid">
    <nav class="set-nav">
      <a class="on">Dados do buffet</a>
      <a>Marca &amp; tema</a>
      <a>Notificações</a>
      <a>Integrações</a>
    </nav>
    <div>
      <div class="card card-pad set-section">
        <div class="card-title" style="margin-bottom:var(--e-5)">Dados do buffet</div>
        <div class="set-row" style="margin-bottom:var(--e-5)">
          <div class="field"><label class="label">Nome da unidade</label><input class="input" value="Mundo Mágico — Campinas"></div>
          <div class="field"><label class="label">Franquia</label><select class="select"><option>Mundo Mágico</option><option>Sonho Mágico</option></select></div>
        </div>
        <div class="set-row" style="margin-bottom:var(--e-5)">
          <div class="field"><label class="label">Telefone / WhatsApp</label><div class="input-icon"><svg class="ico"><use href="#i-phone"/></svg><input class="input" value="(19) 99876-5432"></div></div>
          <div class="field"><label class="label">E-mail de contato</label><div class="input-icon"><svg class="ico"><use href="#i-mail"/></svg><input class="input" value="campinas@mundomagico.com"></div></div>
        </div>
        <div class="field"><label class="label">Endereço</label><input class="input" value="Av. das Festas, 1200 — Cambuí, Campinas/SP"></div>
      </div>

      <div class="card card-pad set-section">
        <div class="card-title" style="margin-bottom:var(--e-2)">Notificações</div>
        <div class="set-toggle-row"><div><div class="st">Novo contrato fechado</div><div class="ss">Avisa a gerência por e-mail e no painel</div></div><label class="toggle"><input type="checkbox" checked><span class="track"></span></label></div>
        <div class="set-toggle-row"><div><div class="st">Pagamento pendente</div><div class="ss">Lembrete 3 dias antes da festa</div></div><label class="toggle"><input type="checkbox" checked><span class="track"></span></label></div>
        <div class="set-toggle-row"><div><div class="st">Chamado de manutenção urgente</div><div class="ss">Notificação imediata para o responsável</div></div><label class="toggle"><input type="checkbox" checked><span class="track"></span></label></div>
        <div class="set-toggle-row"><div><div class="st">Resumo semanal</div><div class="ss">Relatório de ocupação toda segunda</div></div><label class="toggle"><input type="checkbox"><span class="track"></span></label></div>
      </div>

      <div class="card card-pad set-section" style="margin-bottom:0">
        <div class="card-title" style="margin-bottom:var(--e-5)">Marca &amp; tema</div>
        <div class="row gap-4" style="flex-wrap:wrap">
          <div class="field" style="flex:1;min-width:160px"><label class="label">Cor primária</label>
            <div class="row gap-3"><span style="width:40px;height:40px;border-radius:10px;background:var(--rosa);box-shadow:var(--sombra-sm)"></span><input class="input mono" value="#D4537E"></div>
          </div>
          <div class="field" style="flex:1;min-width:160px"><label class="label">Cor de destaque</label>
            <div class="row gap-3"><span style="width:40px;height:40px;border-radius:10px;background:var(--dourado);box-shadow:var(--sombra-sm)"></span><input class="input mono" value="#BA7517"></div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
