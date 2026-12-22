'use strict';
(() => {
  const form = document.querySelector('#redeem');
  const code = document.querySelector('#code');
  const consent = document.querySelector('#consent');
  const submit = document.querySelector('#enter');
  const label = submit.querySelector('span');
  const status = document.querySelector('#status');
  const retry = document.querySelector('#retry');
  const hint = document.querySelector('#count');
  const preview=location.pathname==='/preview'&&location.hostname==='127.0.0.1';
  let retryPreview=false;
  let busy = false;
  let denied = new URLSearchParams(location.search).get('reason') === 'revoked';
  let redirecting = false;
  const resetText = '验证并进入';
  const normalize = value => value.normalize('NFKC').toUpperCase().replace(/[\s‐‑‒–—−-]/gu, '');
  function message(text, kind = '') {
    status.textContent = text;
    status.dataset.kind = kind;
    retry.hidden = kind !== 'network';
  }
  function updateCount() {
    const raw = normalize(code.value);
    hint.textContent = raw.length ? raw.length + ' / 16' : '16 位';
    if (raw.length === 16 && /^[A-Z2-9]+$/.test(raw) && document.activeElement !== code)
      code.value = raw.match(/.{4}/g).join('-');
  }
  code.addEventListener('input', () => {
    updateCount();
    code.removeAttribute('aria-invalid');
    if (!busy) message('');
  });
  code.addEventListener('blur', updateCount);
  consent.addEventListener('change', () => {
    consent.removeAttribute('aria-invalid');
    if (!busy && consent.checked) message('');
  });
  function setBusy(state, text = resetText) {
    busy = state;
    submit.disabled = state;
    submit.setAttribute('aria-busy', String(state));
    label.textContent = text;
  }
  async function fillPreview(){
    if(busy)return;
    setBusy(true,'正在准备预演…');
    consent.checked=false;
    code.readOnly=true;
    try{
      const res=await fetch('/api/local-preview',{method:'POST',body:'{}',credentials:'same-origin',
        redirect:'error',cache:'no-store',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(5500)});
      const value=await res.json();
      if(res.status>=500)throw Error('local');
      retryPreview=false;
      if(!res.ok||!value.code){message(value.error||'请回管理台重新打开预演。','error');return}
      code.value=value.code;
      updateCount();
      message('已填入测试码。请阅读说明后再确认。');
    }catch{
      retryPreview=true;
      message('未能连接工作台，请重新检测。','network');
    }finally{setBusy(false);code.readOnly=false}
  }
  async function access(redeem = false) {
    if (busy || redirecting) return;
    if (!/^https?:$/.test(location.protocol)) {
      message('请使用邀请人发来的完整网址打开，不能直接打开网页文件。','error');
      return;
    }
    const raw = normalize(code.value);
    if (redeem && !/^[A-HJ-NP-Z2-9]{16}$/.test(raw)) {
      code.setAttribute('aria-invalid', 'true');
      code.focus();
      message('请核对 16 位字母和数字，邀请码不含 I、O、0、1。', 'error');
      return;
    }
    if (redeem && !consent.checked) {
      consent.setAttribute('aria-invalid', 'true');
      consent.focus();
      message('请监护人阅读试用与隐私说明，确认同意后继续。','error');
      return;
    }
    setBusy(true,redeem ? '正在核对邀请码…' : '正在检查设备…');
    code.readOnly = redeem;
    consent.disabled = redeem;
    message('');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(redeem ? '/api/redeem' : '/api/session', {
        cache:'no-store', redirect:'error', credentials:'same-origin', signal:controller.signal,
        ...(redeem ? {method:'POST', headers:{'Content-Type':'application/json'},body:JSON.stringify({code:raw,consent:true})} : {})
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.id && ['trial','standard','expired'].includes(data.tier)) {
        if (redeem) {
          const check = await fetch('/api/session',{cache:'no-store',redirect:'error',credentials:'same-origin',signal:controller.signal});
          if ([401,403].includes(check.status)) {
            message('浏览器没有保存此次授权。请允许本站使用 Cookie，并联系邀请人确认。','error');
            return;
          }
          if (!check.ok || (await check.json()).id !== data.id) throw Error('session');
          code.value = '';
        }
        setBusy(true,'正在进入…');
        location.replace('/play');
        redirecting = true;
        return;
      }
      if (response.status === 401 && !redeem && !denied) return;
      if ((response.status === 403 || denied) && !redeem) {
        message('此设备的授权已失效。请联系邀请人核对或换码。','error');
        denied = false;
        return;
      }
      if (response.status === 429) {
        message('操作过于频繁，请稍后再试。','error');
        return;
      }
      if (!data || response.ok || response.status >= 500) throw Error('network');
      message(typeof data.error === 'string' ? data.error : '邀请码暂时不可用，请联系邀请人。','error');
    } catch {
      message('暂时无法连接。请检查网络，确认邀请链接仍有效。','network');
    } finally {
      clearTimeout(timer);
      if (!redirecting) {
        code.readOnly = false;
        consent.disabled = false;
        setBusy(false);
      }
    }
  }
  form.addEventListener('submit',event => {
    event.preventDefault();
    access(true);
  });
  retry.addEventListener('click', () => retryPreview?fillPreview():access(false));
  document.querySelectorAll('[data-dialog]').forEach(button => {
    const modal = document.getElementById(button.dataset.dialog);
    button.addEventListener('click', () => {
      if (modal.showModal) modal.showModal();
      else modal.setAttribute('open','');
      modal.scrollTop = 0;
    });
    modal.querySelector('[data-close]').addEventListener('click', () => {
      if (modal.close) modal.close();
      else modal.removeAttribute('open');
      button.focus();
    });
  });
  window.addEventListener('pageshow',event => {
    if (event.persisted) {
      redirecting = false;
      setBusy(false);
      if(!preview)access(false);
    }
  });
  if(preview){
    document.querySelector('#welcome').textContent='本机预演';
    document.querySelector('.intro').textContent='请使用虚构昵称。验证后将消耗此码，并切换本浏览器的家庭登录。仅在邀请人电脑上可用。';
    fillPreview();
  }else access(false);
})();
