// Grown-up tools use real pictures and word choices, never child-entered HTML.
(() => {
  const add = (parent,tag,text,cls)=>{
    const element = document.createElement(tag);
    if (text != null) element.textContent = text;
    if (cls) element.className = cls;
    parent.append(element);
    return element;
  };
  function wordsPanel(root) {
    const p = memory.profile();
    const max = 12;
    const choices = [...explore.vocabulary.values()].sort((a,b)=>a.name.localeCompare(b.name));
    add(root,'h2','Words to try together');
    add(root,'p','Pick up to 12 words. Open Play games → Word garden → My words to practice. A short round mixes in other pictures when needed.');
    const selected = add(root,'div',null,'practice-list selected-words');
    const search = add(root,'input',null,'practice-search');
    search.type = 'search'; search.setAttribute('aria-label','Search words');
    search.autocomplete = 'off'; search.placeholder = 'Search words…';
    const count = add(root,'span',null,'practice-count');
    const message = add(root,'p'); message.setAttribute('role','status');
    const matches = add(root,'div',null,'practice-list word-results');
    const more = add(root,'button','More words');
    let amount = 24;
    function toggle(item) {
      const previous = p.practice;
      const included = previous.includes(item.name);
      if (!included && previous.length === max) return;
      p.practice = included ? previous.filter(n=>n!==item.name) : [...previous,item.name];
      if (!memory.save()) {
        p.practice = previous;
        message.textContent = 'Could not save. Please check available storage.';
        return;
      }
      refresh();
    }
    function wordButton(parent,item,selected) {
      const button = add(parent,'button');
      button.setAttribute('aria-pressed',String(selected));
      button.setAttribute('aria-label',`${selected ? 'Remove' : 'Add'} ${item.name}`);
      button.disabled = !selected && p.practice.length >= max;
      add(button,'span').innerHTML = explore.image(item);
      add(button,'bdi',item.name);
      if (selected) add(button,'span','×');
      button.onclick = ()=>toggle(item);
    }
    function refresh() {
      selected.replaceChildren(); matches.replaceChildren();
      p.practice.forEach(n=>wordButton(selected,explore.vocabulary.get(n),true));
      count.textContent = `${p.practice.length} of ${max}`;
      const query = search.value.trim().toLowerCase();
      const options = choices.filter(item=>item.name.includes(query) && !p.practice.includes(item.name));
      options.slice(0,amount).forEach(item=>wordButton(matches,item,false));
      more.hidden = options.length<=amount;
      message.textContent = p.practice.length>=max ? 'Remove a word above to add another.' :
        !options.length ? 'No more matching words.' : '';
    }
    more.onclick = ()=>{amount += 24; refresh();};
    search.oninput = ()=>{amount=24; refresh();};
    refresh();
  }
  function artPanel(root) {
    const p = memory.profile();
    if (!p.pictures?.length) return;
    const panel = add(root,'details');
    const title = add(panel,'summary');
    const message = add(panel,'p');
    const grid = add(panel,'div',null,'picture-grid');
    function refresh() {
      title.textContent = `Saved drawings · ${p.pictures.length} of 6`;
      grid.replaceChildren();
      p.pictures.forEach((src,i)=>{
        const figure = add(grid,'figure');
        const img = add(figure,'img');
        img.alt = `Drawing ${i+1}`;
        img.src = src;
        const del = add(figure,'button','Delete','danger');
        const keep = add(figure,'button','Keep'); keep.hidden = true;
        keep.onclick = refresh;
        del.onclick = ()=>{
          if (keep.hidden) { keep.hidden = false; del.textContent='Delete now'; return; }
          p.pictures.splice(i,1);
          if (!memory.save()) {
            p.pictures.splice(i,0,src);
            message.textContent = 'Not deleted. Check storage and try again.';
          } else message.textContent = 'Picture removed.';
          refresh();
        };
      });
    }
    refresh();
  }
  window.workshop = {wordsPanel,artPanel};
})();
