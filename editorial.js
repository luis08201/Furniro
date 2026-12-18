(() => {
  const image = (name, alt = '') => `<img src="assets/editorial-${name}.${[0,1,2].includes(name) ? 'webp' : 'png'}" alt="${alt}">`;
  const benefits = [
    ['quality', 'High Quality', 'crafted from top materials'],
    ['warranty', 'Warranty Protection', 'Over 2 years'],
    ['shipping', 'Free Shipping', 'Order over 150 $'],
    ['support', '24 / 7 Support', 'Dedicated support'],
  ];
  const details = [
    ['address', 'Address', '236 5th SE Avenue, New York NY10000, United States'],
    ['phone', 'Phone', 'Mobile: +(84) 546-6789<br>Hotline: +(84) 456-6789'],
    ['time', 'Working Time', 'Monday-Friday: 9:00 - 22:00<br>Saturday-Sunday: 9:00 - 21:00'],
  ];
  function rows(items) {
    return items.map(([icon, title, text]) => `<div>${image(icon)}<div><h3>${title}</h3>${text}</div></div>`).join('');
  }
  function contact() {
    return `<section class="ed-contact">
      <h2>Get In Touch With Us</h2>
      <p>Have a question about a piece or a room layout? Try the form with sample details. This portfolio uses example contact information and does not send messages.</p>
      <div class="ed-columns">
        <div class="ed-details">${rows(details)}</div>
        <form>
          <label>Your name<input name="name" required autocomplete="name" placeholder="Abc"></label>
          <label>Email address<input name="email" type="email" required autocomplete="email" placeholder="Abc@def.com"></label>
          <label>Subject<input name="subject" placeholder="Optional subject"></label>
          <label>Message<textarea required name="message" placeholder="Tell us about your room"></textarea></label>
          <button type="submit">Submit</button><output role="status"></output>
        </form>
      </div>
    </section>`;
  }
  const posts = [
    ['Going all-in with millennial design', 'Wood', 'Pair pale wood with muted colors and keep everyday objects in easy reach.'],
    ['Exploring new ways of decorating', 'Handmade', 'Start with a sketch of your room. Mark how you walk through it before moving the furniture.'],
    ['Handmade pieces that took time to make', 'Wood', 'Look for the small variations in grain and finish that make each piece unique.'],
    ['A quieter sideboard', 'Design', 'Leave one surface clear to give the eye a place to rest.'],
    ['Styling ceramics at three heights', 'Crafts', 'Group objects by material, then vary their heights to break up the arrangement.'],
    ['A woven workspace', 'Handmade', 'A woven mat protects the desk and brings a little texture to the workday.'],
    ['Modern home in Milan', 'Interior', 'Place the desk beside a window to bring daylight onto the work surface without glare.'],
    ['Colorful office redesign', 'Design', 'Repeat one accent color in your notebook, lamp and wall art.'],
  ];
  const categories = [['Crafts', 2], ['Design', 8], ['Handmade', 7], ['Interior', 1], ['Wood', 6]];
  const stories = ["Try a single oak finish across the dining table and shelves. Soften the repetition with a linen runner and a matte ceramic bowl. Check the palette in the evening, when warm bulbs can turn a subtle beige quite yellow.", "Trace the footprint of the sofa with paper tape. Walk from the door to the window carrying a tray, then open every drawer. If either feels awkward, rotate the rug and chair before you spend money on new furniture.", "Turn a wooden bowl over and follow the grain around its base. A small shift in tone can tell you where two sections meet. Ask the maker how the surface was sealed before choosing a cleaner.", "Clear the top of a sideboard and put back only a lamp and one favorite object. Live with the arrangement for a week. If keys start collecting there, add a shallow tray instead of another ornament.", "Stand a tall vase behind a low bowl and place a small cup off to one side. View the group from your usual seat. Move the cup until you can see the outline of each piece.", "Choose a tight weave under a keyboard so it sits level. Leave a smooth strip for the mouse and use a small dish for loose clips. Roll the mat away at night to turn the desk back into a dining table.", "In a narrow apartment, a desk can double as a console. Set it perpendicular to the glass, choose a chair that tucks underneath and use a wall lamp to leave space for an open book.", "Pick a color from a print you already own. Try it first on a small object near the desk and then across the room. Keep the surface behind your screen quiet so the accent frames your work rather than competing with it."];
  function post(id) {
    const [title, type, body] = posts[id];
    return `<section class="ed-post">${image(id, title)}
      <div class="ed-meta"><span>${image('user')}Admin</span><span>${image('date')}14 Oct 2022</span><span>${image('tag')}${type}</span></div>
      <h2>${title}</h2><p>${body}</p><p hidden>${stories[id]}</p>
      <button aria-expanded="false" data-read>Read more</button></section>`;
  }
  function pages(count, current) {
    if (count < 2) return '';
    const button = (n, text) => `<button data-page="${n}" ${n === current ? 'aria-current="page"' : ''}>${text}</button>`;
    return Array.from({length: count}, (_, i) => button(i+1, i+1)).join('') + (current < count ? button(current+1, 'Next') : '');
  }
  function blog() {
    return `<div class="ed-blog">
      <div class="ed-feed" aria-live="polite">${[0,1,2].map(post).join('')}</div>
      <div class="ed-side" role="complementary">
        <form><input type="search" fs-list-field="title" aria-label="Search posts"><select hidden fs-list-field="group" aria-label="Category"><option value="">All</option>${categories.map(([n])=>`<option>${n}</option>`).join('')}</select></form>
        <h3>Categories</h3>
        ${categories.map(([name, count]) => `<button data-topic="${name}" aria-pressed="false">${name}<span>${posts.filter(p=>p[1]===name).length}</span></button>`).join('')}
        <h3>Recent Posts</h3>
        ${posts.slice(3).map(([name], i) => `<button data-recent="${i+3}">${image(i+3)}<span>${name}<small>03 Aug 2022</small></span></button>`).join('')}
      </div>
      <div class="ed-pages" role="navigation" aria-label="Blog pages">${pages(3,1)}</div>
    </div>`;
  }
  // app.js inserts the returned markup into its existing main element.
  window.editorialView = (r) => {
    if (!['contact','blog'].includes(r)) return '';
    const title = r === 'contact' ? 'Contact' : 'Blog';
    return `<div class="ed-root"><div class="ed-banner"><img src="assets/logo.png" alt=""><h1>${title}</h1><div><a href="#home">Home</a><i aria-hidden="true"></i>${title}</div></div>
      ${r === 'contact' ? contact() : blog()}
      <div class="ed-benefits">${rows(benefits)}</div></div>`;
  };
  window.initEditorial = (r) => {
    const root = document.querySelector('.ed-root');
    if (!root) return;
    if (r === 'contact') {
      root.querySelector('form').onsubmit = e => {
        e.preventDefault();
        e.stopPropagation();
        e.currentTarget.querySelector('output').textContent = 'Demo only. Nothing was sent.';
      };
      return;
    }
    const feed = root.querySelector('.ed-feed');
    const search = root.querySelector('input');
    let topic = '';
    function update(page = 1, recent = null) {
      const ids = recent !== null ? [recent] : matches;
      feed.innerHTML = ids.slice((page-1)*3, page*3).map(post).join('') || 'No posts found.';
      root.querySelector('.ed-pages').innerHTML = pages(Math.ceil(ids.length/3), page);
      root.querySelectorAll('[data-topic]').forEach(b => b.setAttribute('aria-pressed', b.dataset.topic === topic));
    }
    let matches=posts.map((_,i)=>i);
    const select=root.querySelector('select');
    mountFilters(search.form,posts.map(([name,group],i)=>[i,name,group]),ids=>{matches=ids;update()});
    function changeTopic(){select.value=topic;select.dispatchEvent(new Event('input',{bubbles:true}));select.dispatchEvent(new Event('change',{bubbles:true}))}
    search.oninput=()=>update();
    root.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      const data = b.dataset;
      if ('read' in data) {
        const text = b.previousElementSibling;
        text.hidden = !text.hidden;
        b.setAttribute('aria-expanded', !text.hidden);
        b.textContent = text.hidden ? 'Read more' : 'Read less';
        return;
      }
      if (data.topic) {
        topic = data.topic === topic ? '' : data.topic;
        changeTopic();
        update();
      } else if (data.recent) {

        update(1, Number(data.recent));
      } else if (data.page) update(Number(data.page));
      feed.scrollIntoView({block: 'start'});
    };
  };
})();