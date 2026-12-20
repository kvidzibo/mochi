// Three stops at a time: a shared experience, an activity, then play off the screen.
// Use stable titles for authored content rather than its presentation order in the shelves.
(() => {
  const trips = [
    ['morning','Good morning','sun','Pip',[
      ['Get Dressed','scarf','What shall Mochi wear?'],
      ['Breakfast for two','apple','Bruno needs help with breakfast.'],
      ['Pretend Bakery','bowl','Let’s stir a pretend bowl together!']]],
    ['animals','Farm friends','cow','Bruno',[
      ['A day on the farm','cow','Shall we meet the cow?'],
      ['Who Makes That Sound','duck','Can you hear the animal?'],
      ['Chair Safari','elephant','Make an elephant trunk together!']]],
    ['seeds','From a seed','sunflower','Tilly',[
      ['A Sleepy Seed','sprout','A little seed has a story.'],
      ['My little garden','plant pot','Grow a plant of your own!'],
      ['Growing Flower','tulip','Now grow like a flower together.']]],
    ['music','Make a band','drum','Coco',[
      ['A noisy parade','maracas','Let’s play a tune for Coco.'],
      ['Little Orchestra','guitar','Make music with Mochi!'],
      ['Foot Orchestra','drum','Can your feet play a beat?']]],
    ['faces','Funny faces','mirror','Mimi',[
      ['Where Is My Nose','mirror','Where is the bear’s nose?'],
      ['Happy or Sad','heart','How does our friend feel?'],
      ['Face Parade','balloon','Make a funny face together!']]],
    ['sleep','Sleep tight','moon','Luna',[
      ['A sleepy bunny','teddy bear','Pip is getting sleepy.'],
      ['Luna’s Night Light','star','A little bedtime story.'],
      ['A Hug for Me','heart','Time for a hug or a wave.']]]
  ];

  function routes(activities, p) {
    const lookup = new Map(activities.map(a=>[a.name,a]));
    return trips.map(([id,name,cover,buddy,steps])=>({
      id, name, buddy, icon:toyArt(cover),
      stops:steps.map(([title,prop,invitation])=>{
        const game = lookup.get(title);
        if (!game) throw Error('Unknown trip activity: '+title);
        return {game,prop,invitation};
      })
    })).filter(route=>route.stops.every(({game})=>!p.places.includes(game.place) &&
      !(game===gardenGame && p.places.includes('garden'))));
  }

  // Each child may leave any trip and continue at its current stop on another day.
  function open({activities, show, header, say, button, activity, home, catalog, travel}) {
    const p = memory.profile();
    const options = routes(activities,p);
    const progress = p.trips;
    const current = route=>progress[route.id] || 0;
    function choose() {
      // Keep the covers in familiar positions. A small picture shows the next stop.
      for (const route of options) {
        const index = current(route);
        route.badge = index ? toyArt(route.stops[index].prop) : '';
      }
      catalog('Pick a little trip!',options,begin,home);
    }
    function begin(route) {
      const index = current(route);
      const step = route.stops[index];
      if (step.game.place) travel(step.game.place);
      else if (step.game === gardenGame) travel('garden');
      activity(step.game,choose,text=>{
        const finished = index+1 === route.stops.length;
        if (finished) delete progress[route.id];
        else progress[route.id] = index+1;
        // Keep playing in memory even when this checkpoint cannot survive a restart.
        if (!memory.save()) text = 'Trip not saved. Ask a grown-up for space.';
        if (finished) postcard(route,text);
        else crossing(route,text);
      });
    }
    function crossing(route,text) {
      const root = show('trip-stop',choose,'<div class="trip-path"></div>');
      header();
      const next = current(route);
      const path = root.querySelector('.trip-path');
      for (const [i,step] of route.stops.entries()) {
        if (i === next) {
          button(path,'trip-marker next-stop','Next stop',toyArt(step.prop)+art('next'),()=>begin(route));
        } else {
          const token = document.createElement('div');
          token.className = 'trip-marker '+(i<next?'visited':'ahead');
          token.innerHTML = toyArt(step.prop);
          path.append(token);
        }
      }
      const buddy = document.createElement('div');
      buddy.className = 'trip-guide'; buddy.innerHTML = pal(route.buddy,true);
      path.children[next].append(buddy);
      button(root,'round trip-end','Back to Mochi',toyArt('bed'),()=>home());
      say(`${text} ${route.stops[next].invitation}`);
    }
    function postcard(route,text) {
      const root = show('trip-stop',home,'<div class="trip-card"></div>');
      header();
      root.querySelector('.trip-card').innerHTML = pet('love',p.outfit)+route.icon+pal(route.buddy,true);
      button(root,'round trip-end','Back to Mochi',toyArt('bed'),()=>home());
      say(text);
    }
    choose();
  }
  window.littleTrips = {routes, open};
})();
