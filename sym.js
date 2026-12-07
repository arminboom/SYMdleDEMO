let style = document.createElement('style');
document.head.appendChild(style);
let sheet = style.sheet;

let delay = 200
var stopped = false

var syms = ['!', '"', '#', '$', '%', '&', '(', ')', '*', '+', '·', '.', '/', ':', ';', '<', '=', '>', '?', '@',
            '[', ']', '^', '_', '`', '{', '|', '}', '~', '¡', '¢', '£', '¤', '¥', '¦', '§', '¨', '©', '«', '¬',
            '®', '¯', '°', '±', '´', 'µ', '¶', '¸', '»', '¿'
    ]
let nod = ','
var removed = Array.from(syms).filter(char => char !== nod).join(' ')

const wrap = (element, target) => {
      if (!element || !target) return;

      let wrapper;
      if (typeof target === "object" && target.nodeType === 1) {
        wrapper = target;
      } else {
        wrapper = createElement(target);
      }   

      element.parentNode.insertBefore(wrapper, element);
      wrapper.appendChild(element);

      return wrapper;
    };

function htpshow () {
  document.getElementById("info").innerHTML = "Upon interacting with the 'ROLL' button, 5 'Balott-boxes' will show up, these will transform into a selection of 50 randomized symbols." + "<br>" +
  "Each symbol gets revealed within a second after the last.<br>" +
  "<br>When all 5 are revealed, the game will award badges that give score based on similarities, patterns, individual qualities and specific conditions. <br>" +
  "There are many to collect, so good luck!" + "<br>" +
  "<br>If the scoring is done, the game will grant a rarity rating, your goal is to reach the highest possible score.<br>" +
  "<br>Since this is only the alpha/demo version, you may roll as much as you please, have fun!<br>" +
  "<a href=>Close</a>"
}

function symshow () {
  document.getElementById("info").innerHTML = "The list of available symbols: <br>" + removed + "<br>" +
  "<br>The first 50 unicodes were selected that met the following conditions:<br>" +
  "The unicode must not: represent a digit or a letter, be a blank/undisplayble character and not be unique (apart from pairs) <br>" + "<br>" +
  "Source: <a href=https://unicodes.jessetane.com/>https://unicodes.jessetane.com/</a><br>" +
  "<a href=>Close</a>"
}

function updshow () {
  document.getElementById("info").innerHTML = "1 month anniversary!<br>" +
  "<br>Reworked cutscenes for the following:<br>" +
  "??? - 1.625B (Non-identical variant), ??? - 625M (UNIFORMITY variant)<br>"+
  "<br>LAST CHANCE TO GET SYMDLE ROLL TOKEN - LIKELYHOODS HAVE BEEN INCREASED BY 10X ONLY FOR TODAY, THEN LEAVES FOREVER!!!"+
  "<br>Added something special AND rollspeed is 2.5x faster only for today as well!<br>"+
  "<br>Something has materialized on the homepage, yet it seems like it has no use yet..." +
  "<br>The indicator now works! (For very few, it will be extended very soon, the font had to be monospaced as well)"+
  "<a href=><br>Close</a>"
}

function enshow () {
  document.getElementById("info").innerHTML = "The game is currently into a month of development" + "<br>" +
  "<br>This is my first larger game-like project, which has been built up from the ground, where almost all content was produced by entirely myself <br>" +
  "And most importantly, no use of AI or any generative tools were used for this project." + "<br>" +
  "<a href=>Close</a>"
}

function cshow () {
  document.getElementById("info").innerHTML = "All content seen here were made by me and the following was modified by me:" + "<br>" +
  "<br>Sounds: DRAGON-STUDIO, SUBMORITY, SoundReality, Black_Kumizhi, Alex_Jauk, SamuelFJohhans, ejah_music and freesound_community on Pixabay <br>" +
  "Letter badges: <a href=https://scrabble.collinsdictionary.com/word-lists/>https://scrabble.collinsdictionary.com/word-lists/</a><br>" +
  "What made the badge design possible: <a href=https://abdessalam.dev/blog/wrap-an-element-with-custom-createelement-in-javascript/>https://abdessalam.dev/blog/wrap-an-element-with-custom-createelement-in-javascript/</a><br>" +
  "<a href=>Close</a>"
}

function displaymessage () {
  function adder(x) {
  return new Promise((resolve) => {
    setInterval(() => {
      resolve(x);
    }, delay);
  });
}

function timedadder(x, y) {
  return new Promise((resolve) => {
    setInterval(() => {
      resolve(x);
    }, y);
  });
}

  var roll = []
  var displayroll = []
  var toreveal = ['☐', '☐', '☐', '☐', '☐']

  async function generator() {
  for (let index = 0; index < 5; index++) {
    let gen = Math.floor((Math.random() * syms.length)); 
    toreveal.pop()
    roll.push(syms[gen])
    await adder(displayroll.push(roll[index]));
    let no = ','
    var remove = Array.from(roll).filter(char => char !== no).join('')
    var torevealremove = Array.from(toreveal).filter(char => char !== no).join('')
    var displayremove = Array.from(displayroll).filter(char => char !== no).join('')
    document.getElementById("rand").innerText = displayremove + torevealremove
    document.getElementById("reveal").play()
    document.getElementById("reveal").currentTime = 0
    }
    
    //If statements of hell
    async function checker() {
    let addscore = []
    let decoyroll = []
    let decoy = ['!', '"', '#', '$', '%', '&', '(', ')', '*', '+', '·', '.', '/', ':', ';', '<', '=', '>', '?', '@',
            '[', ']', '^', '_', '`', '{', '|', '}', '~', '¡', '¢', '£', '¤', '¥', '¦', '§', '¨', '©', '«', '¬',
            '®', '¯', '°', '±', '´', 'µ', '¶', '¸', '»', '¿']
    const cw = document.getElementById('cutscenewrapper')
    const img = document.createElement('img')

    function makeCutsceneAssets(srcname, idname, classname) {
    img.setAttribute('src', srcname)
    img.setAttribute('id', idname)
    img.setAttribute('class', classname)
    cw.append(img)
    }
    function customText (text) {
      const el = document.createElement('p')
      el.textContent = text
      el.setAttribute('class', 'customtext')
      cw.append(el)
    }
    function typeWriter(dialog) {
            let index = 0;
            let interval = setInterval(function () {
                if (index < dialog.length) {
                    document.getElementById("typesym").innerHTML += dialog.charAt(index);
                    index++;
                } else {
                  setTimeout(function() {
                    document.getElementById("typesym").innerHTML = " "
                    clearInterval(interval);
                  }, dialog.length+1000);
                }
            }, 80);
        }
    
    // Math category
    function Maths(value) {
    if (value == '¬' || value == '+' || value == '%' || value == '·' || value == ':' || value == '^' || value == '~' || value == '=' || value == '>' || value == '<')
    return true;
    else 
    return false;
    }
    let AllMaths = roll.every(Maths)
    let SomeMaths = roll.some(Maths)

    if (((AllMaths == true) && remove[0] !== remove[1]) && ((AllMaths == true) &&remove[0] !== remove[2]) && ((AllMaths == true) &&remove[0] !== remove[3]) 
      && ((AllMaths == true) && remove[1] !== remove[2]) && ((AllMaths == true) &&remove[1] !== remove[3]) && ((AllMaths == true) &&remove[1] !== remove[4])
      && ((AllMaths == true) && remove[2] !== remove[0]) && ((AllMaths == true) &&remove[2] !== remove[3]) && ((AllMaths == true) &&remove[2] !== remove[4])
      && ((AllMaths == true) && remove[3] !== remove[0]) && ((AllMaths == true) &&remove[3] !== remove[1]) && ((AllMaths == true) &&remove[3] !== remove[4])
      && ((AllMaths == true) && remove[4] !== remove[0]) && ((AllMaths == true) &&remove[4] !== remove[1]) && ((AllMaths == true) &&remove[4] !== remove[2]) 
    ) {
      givepoints(516500)
      addscore.push(516500)
      await adder(addbadge('hightier', "VERSATILE MATHEMATICAL", "All mathematical - Mathematical within", "All symbols in your roll are different from eachother and resembles a mathematical symbol", "+516,500 SYM"))
    }
    else if (AllMaths == true
    ) {
      givepoints(156250)
      addscore.push(156250)
      await adder(addbadge('hightier', "All mathematical", "Mathematical within", "All symbols in your roll resembles a mathematical symbol", "+156,250 SYM"))
    }
    else if (SomeMaths == true
    ) {
      givepoints(50)
      addscore.push(50)
      await adder(addbadge('lowtier', "Mathematical within", null, "At least one symbol in your roll resembles a mathematical symbol", "+50 SYM", null, Maths))
    }

    // Currency category
    function Currency(value) {
    if (value == '¢' || value == '$' || value == '£' || value == '¥' || value == '¤')
    return true;
    else
    return false;
    }
    let AllCurrency = roll.every(Currency)
    if (((AllCurrency == true) && remove[0] !== remove[1]) && ((AllCurrency == true) &&remove[0] !== remove[2]) && ((AllCurrency == true) &&remove[0] !== remove[3]) 
      && ((AllCurrency == true) && remove[1] !== remove[2]) && ((AllCurrency == true) &&remove[1] !== remove[3]) && ((AllCurrency == true) &&remove[1] !== remove[4])
      && ((AllCurrency == true) && remove[2] !== remove[0]) && ((AllCurrency == true) &&remove[2] !== remove[3]) && ((AllCurrency == true) &&remove[2] !== remove[4])
      && ((AllCurrency == true) && remove[3] !== remove[0]) && ((AllCurrency == true) &&remove[3] !== remove[1]) && ((AllCurrency == true) &&remove[3] !== remove[4])
      && ((AllCurrency == true) && remove[4] !== remove[0]) && ((AllCurrency == true) &&remove[4] !== remove[1]) && ((AllCurrency == true) &&remove[4] !== remove[2]) 
    ) {
      givepoints(133333000)
      addscore.push(133333000)
      await adder(addbadge('hightier', "INFINITUS MONETAR", "All currencies - Currency within", "All symbols in your roll are different from eachother and resembles a monetary symbol.", "+133,333,000 SYM", "Now at this point you probably have enough money and quite franky, enough luck to win a lottery so just go ahead and buy a ticket. | Cutscene not yet inplemented, sorry!"))
    }
    else if (AllCurrency == true
    ) {
      givepoints(5000000)
      addscore.push(5000000)
      await adder(addbadge('hightier', "All currencies", "Currency within", "All symbols in your roll resembles a monetary symbol", "+5,000,000 SYM"))
    }
    else if (remove.includes("¢") || remove.includes("$") || remove.includes("£") || remove.includes("¥") ||
        remove.includes("¤") 
    ) {
      givepoints(100)
      addscore.push(100)
      await adder(addbadge('lowtier', "Currency within", null, "At least one symbol in your roll resembles a monetary symbol", "+100 SYM", null, Currency))
    }

    // Grammatical category
    function Grammatics(value) {
    if (value == '!' || value == '?' || value == '.' || value == '¿' || value == '¡' || value == ':' || value == ';' || value == '*')
    return true;
    else 
    return false;
    }
    let AllGrammatics = roll.every(Grammatics)
    if (((AllGrammatics == true) && remove[0] !== remove[1]) && ((AllGrammatics == true) &&remove[0] !== remove[2]) && ((AllGrammatics == true) &&remove[0] !== remove[3]) 
      && ((AllGrammatics == true) && remove[1] !== remove[2]) && ((AllGrammatics == true) &&remove[1] !== remove[3]) && ((AllGrammatics == true) &&remove[1] !== remove[4])
      && ((AllGrammatics == true) && remove[2] !== remove[0]) && ((AllGrammatics == true) &&remove[2] !== remove[3]) && ((AllGrammatics == true) &&remove[2] !== remove[4])
      && ((AllGrammatics == true) && remove[3] !== remove[0]) && ((AllGrammatics == true) &&remove[3] !== remove[1]) && ((AllGrammatics == true) &&remove[3] !== remove[4])
      && ((AllGrammatics == true) && remove[4] !== remove[0]) && ((AllGrammatics == true) &&remove[4] !== remove[1]) && ((AllGrammatics == true) &&remove[4] !== remove[2]) 
    ) {
      givepoints(2326500)
      addscore.push(2326500)
      await adder(addbadge('hightier', "VERSATILE GRAMMATICAL", "All grammatics - Grammatics within", "All symbols in your roll are different from eachother and resembles a commonly used grammatic symbol", "+2,326,500 SYM"))
    }
    else if (AllGrammatics == true
    ) {
      givepoints(475000)
      addscore.push(475000)
      await adder(addbadge('hightier', "All grammatics", "Grammatics within", "All symbols in your roll resembles a commonly used grammatic symbol", "+475,000 SYM"))
    }
    else if (remove.includes("!") || remove.includes("?") || remove.includes(".") || remove.includes("¿") || 
        remove.includes("¡") || remove.includes(":") || remove.includes(";") || remove.includes("*") 
    ) {
      givepoints(75)
      addscore.push(75)
      await adder(addbadge('lowtier', "Grammatics within", null, "At least one symbol in your roll resembles a commonly used grammatic symbol", "+75 SYM", null, Grammatics))
    }
    
    function ThreeDStrobogammatics(value) {
    if (value == '+' || value == '·' || value == '¤')
    return true;
    else 
    return false;
    }
    let AllThreeDStrobogammatics = roll.every(ThreeDStrobogammatics)
    if (AllThreeDStrobogammatics == true
    ) {
      await timedadder(document.getElementById("rollframe").style.animation = `rarest 5s`, 0)
      sheet.insertRule('#cutscenewrapper {visibility: visible}')
      await timedadder(document.getElementById("cutscenewrapper").style.animation = `appear 4s both`, 0)
      setTimeout(() => {
        document.getElementById("3D_AUDIO").play()
        makeCutsceneAssets('./CutsceneAssets/3D.png', 'S3D_PNG', 'pnggroup')
        sheet.insertRule('#S3D_PNG {visibility: visible; animation: appear,rollbg 1.5s both; filter: drop-shadow(0px 0px 8px var(--lightsym));}')
        sheet.insertRule('#decoysym {visibility: visible; animation: appear 1.5s both; color: var(--darkersym); font-size: 100px; text-align: center; text-shadow: 0px 0px 8px var(--lightsym); letter-spacing: 25px}')
      }, 3000);
      await timedadder(null, 4500)
      for (let index = 0; index < 3; index++) {
        let Temp3D = ['¤', '+', '·'];
        await timedadder(decoyroll.push(Temp3D[index]), 500)
        document.getElementById("decoysym").innerText += decoyroll[index]       
      }
      await timedadder(null, 4000)
      if (!remove.includes('¤')) {
        decoyroll.pop('¤')
        document.getElementById("decoysym").innerText = decoyroll
      }
      if (!remove.includes('+')) {
        decoyroll.pop('+')
        document.getElementById("decoysym").innerText = decoyroll
      }
      if (!remove.includes('·')) {
        decoyroll.pop('·')
        document.getElementById("decoysym").innerText = decoyroll
      }
      await timedadder(null, 1500)
      await timedadder(document.getElementById("cutscenewrapper").style.animation = 'disappear 1.5s both', 0)
      await timedadder(document.getElementById("S3D_PNG").style.animation = 'disappear,rollbg 1.5s both', 0)
      setTimeout(() => {
        document.getElementById("FinalistTier").play()
        document.getElementById("FinalistTier").currentTime = 0
        sheet.insertRule('#cutscenewrapper, .pnggroup {display: none}')
      }, 2000);
      givepoints(64300000)
      addscore.push(64300000)
      await adder(addbadge('hightier', "3D STROBOGRAMMATIC", null, "For each symbol in your roll, if it were set to be in a 3D plane within a finite rotation, a side would remain unchanged", "+64,300,000 SYM"))
    }

    function TwoDStrobogammatics(value) {
    if (value == '+' || value == '-' || value == '|' || value == '=' || value == ':' || value == '¦' || value == '¤' || value == '·')
    return true;
    else 
    return false;
    }
    let AllTwoDStrobogammatics = roll.every(TwoDStrobogammatics)
    if (AllTwoDStrobogammatics == true
    ) {
      givepoints(475000)
      addscore.push(475000)
      await adder(addbadge('hightier', "2D Strobogrammatic", null, "Your roll would be the same if all symbols would be flipped in the Y-axis, and would have equal length in the X-axis", "+475,000 SYM"))
    }

    function OneDStrobogammatics(value) {
    if (value == '+' || value == '-' || value == '|' || value == '=' || value == ':' || value == '¦' || value == '¤' || value == '[' || value == ']' || value == '{' || value == '}' || value == '(' || value == ')' || value == '·')
    return true;
    else 
    return false;
    }
    let AllOneDStrobogammatics = roll.every(OneDStrobogammatics)
    if (AllOneDStrobogammatics == true
    ) {
      givepoints(29000)
      addscore.push(29000)
      await adder(addbadge('lowtier', "1D Strobogrammatic", null, "Your roll would be the same if all symbols would be flipped 180° only in the Y-axis", "+29,000 SYM"))
    }

    function UBT_R(value) {
    if (value == '(' || value == '{' || value == '[')
    return true;
    else
    return false;
    }
    function UBT_L(value) {
    if (value == ')' || value == '}' || value == ']')
    return true;
    else
    return false;
    }
    let AllUBTR = roll.every(UBT_R)
    let AllUBTL = roll.every(UBT_L)

    if ((AllUBTR == true && remove.includes('(') && remove.includes('{') && remove.includes('[')) ||
        (AllUBTL == true && remove.includes(')') && remove.includes('}') && remove.includes(']'))
    ) {
      givepoints(32150000)
      addscore.push(32150000)
      await adder(addbadge('hightier', "UNIFIED BRACKET TRIAD", null, "Your roll consists of only brackets, where all 3 types are present and are facing the same direction", "+32,150,000 SYM", "Cutscene not yet implemented, sorry!"))
    }

    //x-Pair
    if ((remove[0] == remove[1]) && (remove[1] == remove[2]) && (remove[2] == remove[3]) && (remove[3] == remove[4])   
    ) {
      let exoformity = Math.floor(Math.random() * 50) + 1;
      await timedadder(document.getElementById("rollframe").style.animation = `rarest 5s`, 0)
      sheet.insertRule('#cutscenewrapper {visibility: visible}')
      await timedadder(document.getElementById("cutscenewrapper").style.animation = `appear 4s both`, 0)
      setTimeout(() => {
        document.getElementById("UNIFORMITY_AUDIO").play()
        makeCutsceneAssets('./CutsceneAssets/UNIFORMITY.png', 'UNIFORMITY_PNG', 'pnggroup')
        sheet.insertRule('#UNIFORMITY_PNG {visibility: visible; animation: appear 1.5s both;}')
        sheet.insertRule('#decoysym {visibility: visible; animation: appear 1.5s both;}')
      }, 3000);
      for (let index = 0; index < displayremove.length+1; index++) {
        let decoygen = Math.floor((Math.random() * decoy.length)); 
        sheet.insertRule('#UNIFORMITY_PNG {animation: rollbg 1.5s both 5;}')
        sheet.insertRule('#decoysym {animation: rollbg 1.5s both 5 3s;}')
        await timedadder(decoyroll.push(decoy[decoygen]), 1500)
        document.getElementById("decoysym").innerText = decoy[decoygen]
        if (index == 5) {
          document.getElementById("decoysym").innerText = remove[0]
          sheet.insertRule('#UNIFORMITY_PNG {filter: drop-shadow(0px 0px 8px var(--lightsym))}')
        }
      }
      await timedadder(null, 1500)
      if (exoformity == 1) {
        await timedadder(document.getElementById("UNIFORMITY_PNG").style.zoom = '175%', 0)
        let exo_dialog = ["And as every symbol unites to create a perfect formation with the stars aligning", "The definition of an utopia has been achieved in this world of randomized symbols..."]
        let exozoom = document.getElementById("cutscenewrapper")
        document.getElementById("EXOFORMITY_AUDIO").play()
        setTimeout(() => {
          makeCutsceneAssets('./CutsceneAssets/EXOFORMITY.png', 'EXOFORMITY_PNG', 'pnggroup')
          sheet.insertRule('#decoysym {text-shadow: 0px 0px 8px var(--darkersym)}')
        }, 350);
        await timedadder(exozoom.style.animation = 'exo 1.25s both', 1250)
        await timedadder(document.getElementById("EXOFORMITY_PNG").style.animation = 'exoflicker 1s infinite both', 0)
        sheet.insertRule('#typesym {visibility: visible; animation: appear 1.5s both; bottom: 10%; position: absolute; text-shadow: 0px 0px 8px white; color: white; font-size: 30px}')
        setTimeout(function() {
          typeWriter(exo_dialog[0]);
        }, 0);
        setTimeout(function() {
          typeWriter(exo_dialog[1]);
        }, 9000);
        for (let index = 0; index < 50; index++) {
          let decoygen = Math.floor((Math.random() * decoy.length)); 
          await timedadder(decoyroll.push(decoy[decoygen]), 320)   
          document.getElementById("decoysym").innerText = decoy[decoygen]
          if (index == 49) {
            sheet.insertRule('#decoysym {display: none}')
          }
        }
        await timedadder(document.getElementById("EXOFORMITY_PNG").style.animation = 'disappear,rollbg 1.5s both normal,backwards', 0)
      }
      await timedadder(document.getElementById("cutscenewrapper").style.animation = 'disappear 1.5s both', 0)
      setTimeout(() => {
        sheet.insertRule('#cutscenewrapper, .pnggroup {display: none}')
      }, 2000);
      if (exoformity == 1) {
      setInterval(() => {
        let decoygen = Math.floor((Math.random() * decoy.length)); 
        document.getElementById("rand").innerText = Array(5).fill(decoy[decoygen]).filter(char => char !== nod).join('')
      }, 500);
      givepoints(625000000)
      addscore.push(625000000)
      await adder(addbadge('hightier', "EXOFORMITY", "UNIFORMITY - Four of a kind - Three of a kind - Two of a kind", '"And alas, everything is in their place"', "+625,000,000 SYM", "1/50 when getting UNIFORMITY"))
      }
      else {
      await timedadder(document.getElementById("UNIFORMITY_PNG").style.animation = 'disappear,rollbg 1.5s both normal,backwards', 0)
      givepoints(12500000)
      addscore.push(12500000)
      await adder(addbadge('hightier', "UNIFORMITY", "Four of a kind - Three of a kind - Two of a kind", "Every symbol in the roll is the same", "+12,500,000 SYM"))
      }
      setTimeout(() => {
        document.getElementById("FinalistTier").volume = 0
      }, 15000)
    }
    else if ((remove[0] == remove[1] && remove[1] == remove[2] && remove[2] == remove[3]) || (remove[0] == remove[1] && remove[1] == remove[2] && remove[2] == remove[4]) 
      || (remove[1] == remove[2] && remove[2] == remove[3] && remove[3] == remove[4]) || (remove[2] == remove[3] && remove[3] == remove[4] && remove[4] == remove[0]) 
      || (remove[0] == remove[1] && remove[1] == remove[3] && remove[3] == remove[4])   
    ) {
      givepoints(250000)
      addscore.push(250000)
      await adder(addbadge('hightier', "Four of a kind", "Three of a kind - Two of a kind", "Four of the same symbols appear in the roll", "+250,000 SYM"))
    } 
    else if ((remove[0] == remove[1] && remove[1] == remove[2]) || (remove[0] == remove[1] && remove[1] == remove[3]) || (remove[0] == remove[1] && remove[1] == remove[4])
      || (remove[1] == remove[2] && remove[2] == remove[0]) || (remove[1] == remove[2] && remove[2] == remove[3]) || (remove[1] == remove[2] && remove[2] == remove[4])
      || (remove[2] == remove[3] && remove[3] == remove[0]) || (remove[2] == remove[3] && remove[3] == remove[1]) || (remove[2] == remove[3] && remove[3] == remove[4])
      || (remove[3] == remove[4] && remove[4] == remove[0]) || (remove[3] == remove[4] && remove[4] == remove[1]) || (remove[3] == remove[4] && remove[4] == remove[2])
      || (remove[0] == remove[2] && remove[2] == remove[4]) 
    ) {
      givepoints(5000)
      addscore.push(5000)
      await adder(addbadge('lowtier', "Three of a kind", "Two of a kind", "Three of the same symbols appear in the roll", "+5,000 SYM"))
    } 
    else if (remove[0] == remove[1] || remove[0] == remove[2] || remove[0] == remove[3] 
      || remove[1] == remove[2] || remove[1] == remove[3] || remove[1] == remove[4]
      || remove[2] == remove[0] || remove[2] == remove[3] || remove[2] == remove[4]
      || remove[3] == remove[0] || remove[3] == remove[1] || remove[3] == remove[4]
      || remove[4] == remove[0] || remove[4] == remove[1] || remove[4] == remove[2] 
    ) {
      givepoints(250)
      addscore.push(250)
      await adder(addbadge('lowtier', "Two of a kind", null, "Two of the same symbols appear in the roll", "+250 SYM"))
    } 

    //x-Sequence
    if ((((remove[0] == remove[1]) && (remove[1] == remove[2]) && (remove[2] == remove[3])))
      || (((remove[1] == remove[2]) && (remove[2] == remove[3]) && (remove[3] == remove[4])))
    ) {
      givepoints(625000)
      addscore.push(625000)
      await adder(addbadge('hightier', "SEQUENTIFIC", "Sequence of Three - Sequence of Two", "Four of the same symbols appear in a row", "+625,000 SYM"))
    }
    else if (((remove[0] == remove[1]) && (remove[1] == remove[2])) 
      || ((remove[1] == remove[2]) && (remove[2] == remove[3]))
      || ((remove[2] == remove[3]) && (remove[3] == remove[4]))
    ) {
      givepoints(12500)
      addscore.push(12500)
      await adder(addbadge('lowtier', "Sequence of Three", "Sequence of Two", "Three of the same symbols appear in a row", "+12,500 SYM"))
    }
    else if ((remove[0] == remove[1]) || (remove[1] == remove[2]) || (remove[2] == remove[3]) || (remove[3] == remove[4])
    ) {
      givepoints(250)
      addscore.push(250)
      await adder(addbadge('lowtier', "Sequence of Two", null, "Two of the same symbols appear in a row", "+250 SYM"))
    }

    //Other basics
    if ((remove[0] == remove[4])
    ) {
      givepoints(250)
      addscore.push(250)
      await adder(addbadge('lowtier', "Outer wrap", null, "The first and last symbol is the same", "+250 SYM"))
    }

    if ((remove[1] == remove[3])
    ) {
      givepoints(250)
      addscore.push(250)
      await adder(addbadge('lowtier', "Inner wrap", null, "The 2nd and 4th symbol is the same", "+250 SYM"))
    }

    if (((remove[0] == remove[3]) && (remove[1] == remove[2])) || ((remove[1] == remove[4]) && (remove[2] == remove[3]))
    ) {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Pocket mirror", null, "Your roll has an outer and inner wrap", "+500 SYM"))
    }

    if (((remove[0] == remove[4]) && (remove[1] == remove[3])) 
    ) {
      givepoints(1000)
      addscore.push(1000)
      await adder(addbadge('lowtier', "Duowrapped", null, "Your roll has an outer and inner wrap in the center", "+1,000 SYM"))
    }

    if ((remove[0] == remove[2]) && (remove[2] == remove[4])
    ) {
      givepoints(25000)
      addscore.push(25000)
      await adder(addbadge('lowtier', "Hopwraped", null, "Your roll has an outer wrap, with the symbol in the middle being the same of what the wrap is", "+25,000 SYM"))
    }

    if (((remove[1] == remove[2]) && (remove[2] == remove[3])) && (remove[0] == remove[4]) ||
        ((remove[3] == remove[4]) && (remove[4] == remove[0])) && (remove[1] == remove[2]) ||
        ((remove[4] == remove[0]) && (remove[0] == remove[1])) && (remove[2] == remove[3])
    ) {
      givepoints(250000)
      addscore.push(250000)
      await adder(addbadge('hightier', "Full house", null, "Your roll is a full house, 2 of the same symbols with counts of 2 and 3", "+250,000 SYM"))
    }

    if (((remove[0] == remove[1]) && (remove[1] == remove[2])) && (remove[3] == remove[4]) ||
        ((remove[2] == remove[3]) && (remove[3] == remove[4])) && (remove[0] == remove[1])
    ) {
      givepoints(625000)
      addscore.push(625000)
      await adder(addbadge('hightier', "Contigous full house", null, "Your roll is a full house, which is not disrupted by the other symbol", "+625,000 SYM"))
    }

    if (((remove[0] == remove[2]) && (remove[2] == remove[4])) && (remove[1] == remove[3])
    ) {
      givepoints(1250000)
      addscore.push(1250000)
      await adder(addbadge('hightier', "Housewraped", null, "Your roll is a full house, where one acts as a hopwrapped and the other is an inner wrap", "+1,250,000 SYM"))
    }

    if (((remove[0] == remove[1]) && (remove[2] == remove[3])) || ((remove[1] == remove[2]) && (remove[3] == remove[4]))
    ) {
      givepoints(25000)
      addscore.push(25000)
      await adder(addbadge('lowtier', "Consequtive segment", null, "Your roll has a consequtive segment, the first in the block matches with the second one, and the third with the fourth", "+25,000 SYM"))
    }

    if (((remove[0] == remove[2]) && (remove[1] == remove[3])) || ((remove[1] == remove[3]) && (remove[2] == remove[4]))
    ) {
      givepoints(25000)
      addscore.push(25000)
      await adder(addbadge('lowtier', "Repeating segment", null, "Your roll has a repeating segment segment, the first in the block matches with the third one, and the second with the fourth", "+25,000 SYM"))
    }

    if (((remove[0] == remove[4]) && (remove[1] == remove[3])) || ((remove[0] == remove[4]) && (remove[1] == remove[2])) ||
        ((remove[1] == remove[2]) && (remove[3] == remove[4])) || ((remove[0] == remove[1]) && (remove[2] == remove[3])) ||
        ((remove[0] == remove[2]) && (remove[3] == remove[4])) || ((remove[1] == remove[3]) && (remove[2] == remove[4])) 
    ) {
      givepoints(4150)
      addscore.push(4150)
      await adder(addbadge('lowtier', "Two pair", null, "Your roll has two-two different symbols in your roll", "+4,150 SYM"))
    }
    
    //One-Symmers (Start)
    if (remove[0] == "#" && remove[1] == "#" && remove[2] == "#") {
      givepoints(50000)
      addscore.push(50000)
      await adder(addbadge('hightier', "Small mardown", null, "Your roll contains '###' at the start", "+50,000 SYM"))
    }
    else if (remove[0] == "#" && remove[1] == "#") {
      givepoints(5000)
      addscore.push(5000)
      await adder(addbadge('lowtier', "Smaller mardown", null, "Your roll contains '##' at the start", "+5,000 SYM"))
    }
    else if (remove[0] == "#") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Big mardown", null, "Your roll contains '#' at the start", "+500 SYM"))
    }
    if (remove[0] == "+") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Added", null, "Your roll contains '+' at the start", "+500 SYM"))
    }
    if (remove[0] == "-") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Substracted", null, "Your roll contains '-' at the start", "+500 SYM"))
    }
    if (remove[0] == "/") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Commanded", null, "Your roll contains '/' at the start", "+500 SYM"))
    }
    if (remove[0] == "~") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Approximated", null, "Your roll contains '~' at the start", "+500 SYM"))
    }
    if (remove[0] == "§") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Sectioned", null, "Your roll contains '§' at the start", "+500 SYM"))
    }
    if (remove[0] == "¬") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Negated", null, "Your roll contains '¬' at the start", "+500 SYM"))
    }

    if (remove[0] == "µ" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") &&
      (remove[3] == "¶" || remove[3] == "}" || remove[3] == "?" || remove[3] == "$" || remove[3] == "¤") &&
      (remove[4] == "¶" || remove[4] == "}" || remove[4] == "?" || remove[4] == "$" || remove[4] == "¤")
    ) {
      givepoints(5000000)
      addscore.push(5000000)
      await adder(addbadge('hightier', "MICRO'D UNIT: TO THE MAX", "Micro'd unit: 3 digits - Micro'd unit: 2 digits - Micro'd unit: 1 digit - Micro'd", "Your roll contains 'µ' at the start, with four number-like symbol after it", "+5,000,000 SYM"))
    }
    else if (remove[0] == "µ" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") &&
      (remove[3] == "¶" || remove[3] == "}" || remove[3] == "?" || remove[3] == "$" || remove[3] == "¤") 
    ) {
      givepoints(500000)
      addscore.push(500000)
      await adder(addbadge('hightier', "Micro'd unit: 3 digits", "Micro'd unit: 2 digits - Micro'd unit: 1 digit - Micro'd", "Your roll contains 'µ' at the start, with three number-like symbol after it", "+500,000 SYM"))
    }
    else if (remove[0] == "µ" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") 
    ) {
      givepoints(50000)
      addscore.push(50000)
      await adder(addbadge('lowtier', "Micro'd unit: 2 digits", "Micro'd unit: 1 digit - Micro'd", "Your roll contains 'µ' at the start, with two number-like symbol after it", "+50,000 SYM"))
    }
    else if (remove[0] == "µ" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤")   
    ) {
      givepoints(5000)
      addscore.push(5000)
      await adder(addbadge('lowtier', "Micro'd unit - 1 digit", "Micro'd", "Your roll contains 'µ' at the start, with a number-like symbol after it", "+5,000 SYM"))
    }
    else if (remove[0] == "µ") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Micro'd", null, "Your roll contains 'µ' at the start", "+500 SYM"))
    }

    //One-Symmers (Start)[Currency]
    //Dollar here can also act as a number, might change that later
    if (remove[0] == "$" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") &&
      (remove[3] == "¶" || remove[3] == "}" || remove[3] == "?" || remove[3] == "$" || remove[3] == "¤") &&
      (remove[4] == "¶" || remove[4] == "}" || remove[4] == "?" || remove[4] == "$" || remove[4] == "¤")
    ) {
      givepoints(5000000)
      addscore.push(5000000)
      await adder(addbadge('hightier', "DOLLARED UNIT: TO THE MAX", "Dollared unit: 3 digits - Dollared unit: 2 digits - Dollared unit: 1 digit - Dollared", "Your roll contains '$' at the start, with four number-like symbol after it", "+5,000,000 SYM"))
    }
    else if (remove[0] == "$" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") &&
      (remove[3] == "¶" || remove[3] == "}" || remove[3] == "?" || remove[3] == "$" || remove[3] == "¤") 
    ) {
      givepoints(500000)
      addscore.push(500000)
      await adder(addbadge('hightier', "Dollared unit: 3 digits", "Dollared unit: 2 digits - Dollared unit: 1 digit - Dollared", "Your roll contains '$' at the start, with three number-like symbol after it", "+500,000 SYM"))
    }
    else if (remove[0] == "$" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") 
    ) {
      givepoints(50000)
      addscore.push(50000)
      await adder(addbadge('lowtier', "Dollared unit: 2 digits", "Dollared unit: 1 digit - Dollared", "Your roll contains '$' at the start, with two number-like symbol after it", "+50,000 SYM"))
    }
    else if (remove[0] == "$" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤")   
    ) {
      givepoints(5000)
      addscore.push(5000)
      await adder(addbadge('lowtier', "Dollared unit: - 1 digit", "Dollared", "Your roll contains '$' at the start, with a number-like symbol after it", "+5,000 SYM"))
    }
    else if (remove[0] == "$") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Dollared", null, "Your roll contains '$' at the start", "+500 SYM"))
    }

    if (remove[0] == "¢" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") &&
      (remove[3] == "¶" || remove[3] == "}" || remove[3] == "?" || remove[3] == "$" || remove[3] == "¤") &&
      (remove[4] == "¶" || remove[4] == "}" || remove[4] == "?" || remove[4] == "$" || remove[4] == "¤")
    ) {
      givepoints(5000000)
      addscore.push(5000000)
      await adder(addbadge('hightier', "CENTED UNIT: TO THE MAX", "Cented unit: 3 digits - Cented unit: 2 digits - Cented unit: 1 digit - Cented", "Your roll contains '¢' at the start, with four number-like symbol after it", "+5,000,000 SYM"))
    }
    else if (remove[0] == "¢" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") &&
      (remove[3] == "¶" || remove[3] == "}" || remove[3] == "?" || remove[3] == "$" || remove[3] == "¤") 
    ) {
      givepoints(500000)
      addscore.push(500000)
      await adder(addbadge('hightier', "Cented unit: 3 digits", "Cented unit: 2 digits - Cented unit: 1 digit - Cented", "Your roll contains '¢' at the start, with three number-like symbol after it", "+500,000 SYM"))
    }
    else if (remove[0] == "¢" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") 
    ) {
      givepoints(50000)
      addscore.push(50000)
      await adder(addbadge('lowtier', "Cented unit: 2 digits", "Cented unit: 1 digit - Cented", "Your roll contains '¢' at the start, with two number-like symbol after it", "+50,000 SYM"))
    }
    else if (remove[0] == "¢" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤")   
    ) {
      givepoints(5000)
      addscore.push(5000)
      await adder(addbadge('lowtier', "Cented unit: - 1 digit", "Cented", "Your roll contains '¢' at the start, with a number-like symbol after it", "+5,000 SYM"))
    }
    else if (remove[0] == "¢") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Cented", null, "Your roll contains '¢' at the start", "+500 SYM"))
    }

    if (remove[0] == "£" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") &&
      (remove[3] == "¶" || remove[3] == "}" || remove[3] == "?" || remove[3] == "$" || remove[3] == "¤") &&
      (remove[4] == "¶" || remove[4] == "}" || remove[4] == "?" || remove[4] == "$" || remove[4] == "¤")
    ) {
      givepoints(5000000)
      addscore.push(5000000)
      await adder(addbadge('hightier', "STERLINGED UNIT: TO THE MAX", "Sterlinged unit: 3 digits - Sterlinged unit: 2 digits - Sterlinged unit: 1 digit - Sterlinged", "Your roll contains '£' at the start, with four number-like symbol after it", "+5,000,000 SYM"))
    }
    else if (remove[0] == "£" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") &&
      (remove[3] == "¶" || remove[3] == "}" || remove[3] == "?" || remove[3] == "$" || remove[3] == "¤") 
    ) {
      givepoints(500000)
      addscore.push(500000)
      await adder(addbadge('hightier', "Sterlinged unit: 3 digits", "Sterlinged unit: 2 digits - Sterlinged unit: 1 digit - Sterlinged", "Your roll contains '£' at the start, with three number-like symbol after it", "+500,000 SYM"))
    }
    else if (remove[0] == "£" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") 
    ) {
      givepoints(50000)
      addscore.push(50000)
      await adder(addbadge('lowtier', "Sterlinged unit: 2 digits", "Sterlinged unit: 1 digit - Sterlinged", "Your roll contains '£' at the start, with two number-like symbol after it", "+50,000 SYM"))
    }
    else if (remove[0] == "£" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤")   
    ) {
      givepoints(5000)
      addscore.push(5000)
      await adder(addbadge('lowtier', "Sterlinged unit: - 1 digit", "Sterlinged", "Your roll contains '£' at the start, with a number-like symbol after it", "+5,000 SYM"))
    }
    else if (remove[0] == "£") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Sterlinged", null, "Your roll contains '£' at the start", "+500 SYM"))
    }

    //Generalized here can also act as a number, might change that later
    if (remove[0] == "¤" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") &&
      (remove[3] == "¶" || remove[3] == "}" || remove[3] == "?" || remove[3] == "$" || remove[3] == "¤") &&
      (remove[4] == "¶" || remove[4] == "}" || remove[4] == "?" || remove[4] == "$" || remove[4] == "¤")
    ) {
      givepoints(5000000)
      addscore.push(5000000)
      await adder(addbadge('hightier', "GENERALIZED UNIT: TO THE MAX", "Genealized unit: 3 digits - Genealized unit: 2 digits - Genealized unit: 1 digit - Genealized", "Your roll contains '¤' at the start, with four number-like symbol after it", "+5,000,000 SYM"))
    }
    else if (remove[0] == "¤" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") &&
      (remove[3] == "¶" || remove[3] == "}" || remove[3] == "?" || remove[3] == "$" || remove[3] == "¤") 
    ) {
      givepoints(500000)
      addscore.push(500000)
      await adder(addbadge('hightier', "Genealized unit: 3 digits", "Genealized unit: 2 digits - Genealized unit: 1 digit - Genealized", "Your roll contains '¤' at the start, with three number-like symbol after it", "+500,000 SYM"))
    }
    else if (remove[0] == "¤" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") 
    ) {
      givepoints(50000)
      addscore.push(50000)
      await adder(addbadge('lowtier', "Genealized unit: 2 digits", "Genealized unit: 1 digit - Genealized", "Your roll contains '¤' at the start, with two number-like symbol after it", "+50,000 SYM"))
    }
    else if (remove[0] == "¤" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤")   
    ) {
      givepoints(5000)
      addscore.push(5000)
      await adder(addbadge('lowtier', "Genealized unit: - 1 digit", "Genealized", "Your roll contains '¤' at the start, with a number-like symbol after it", "+5,000 SYM"))
    }
    else if (remove[0] == "¤") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Generalized", null, "Your roll contains '¤' at the start", "+500 SYM"))
    }

    if (remove[0] == "¥" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") &&
      (remove[3] == "¶" || remove[3] == "}" || remove[3] == "?" || remove[3] == "$" || remove[3] == "¤") &&
      (remove[4] == "¶" || remove[4] == "}" || remove[4] == "?" || remove[4] == "$" || remove[4] == "¤")
    ) {
      givepoints(5000000)
      addscore.push(5000000)
      await adder(addbadge('hightier', "YENED UNIT: TO THE MAX", "Yened unit: 3 digits - Yened unit: 2 digits - Yened unit: 1 digit - Yened", "Your roll contains '¥' at the start, with four number-like symbol after it", "+5,000,000 SYM"))
    }
    else if (remove[0] == "¥" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") &&
      (remove[3] == "¶" || remove[3] == "}" || remove[3] == "?" || remove[3] == "$" || remove[3] == "¤") 
    ) {
      givepoints(500000)
      addscore.push(500000)
      await adder(addbadge('hightier', "Yened unit: 3 digits", "Yened unit: 2 digits - Yened unit: 1 digit - Yened", "Your roll contains '¥' at the start, with three number-like symbol after it", "+500,000 SYM"))
    }
    else if (remove[0] == "¥" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤") &&
      (remove[2] == "¶" || remove[2] == "}" || remove[2] == "?" || remove[2] == "$" || remove[2] == "¤") 
    ) {
      givepoints(50000)
      addscore.push(50000)
      await adder(addbadge('lowtier', "Yened unit: 2 digits", "Yened unit: 1 digit - Yened", "Your roll contains '¥' at the start, with two number-like symbol after it", "+50,000 SYM"))
    }
    else if (remove[0] == "¥" &&
      (remove[1] == "¶" || remove[1] == "}" || remove[1] == "?" || remove[1] == "$" || remove[1] == "¤")   
    ) {
      givepoints(5000)
      addscore.push(5000)
      await adder(addbadge('lowtier', "Yened unit: - 1 digit", "Yened", "Your roll contains '¥' at the start, with a number-like symbol after it", "+5,000 SYM"))
    }
    else if (remove[0] == "¥") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Yened", null, "Your roll contains '¥' at the start", "+500 SYM"))
    }

    //One-Symmers (End)
    if (remove[4] == "!") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Exclaimed", null, "Your roll contains '!' at the end", "+500 SYM"))
    }
    if (remove[4] == "?") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Questioned", null, "Your roll contains '?' at the end", "+500 SYM"))
    }
    if (remove[4] == ".") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Sentenced", null, "Your roll contains '.' at the end", "+500 SYM"))
    }
    if (remove[4] == "%") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Perchanced", null, "Your roll contains '%' at the end", "+500 SYM"))
    }
    if (remove[4] == "*") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Starred", null, "Your roll contains '*' at the end", "+500 SYM"))
    }
    if (remove[4] == ":") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Included", null, "Your roll contains ':' at the end", "+500 SYM"))
    }
    if (remove[4] == ";") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Differed", null, "Your roll contains ';' at the end", "+500 SYM"))
    }
    if (remove[4] == "©") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Copyrighted", null, "Your roll contains '©' at the end", "+500 SYM"))
    }
    if (remove[4] == "®") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Registered", null, "Your roll contains '®' at the end", "+500 SYM"))
    }
    if (remove[4] == "°") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Degreed", null, "Your roll contains '°' at the end", "+500 SYM"))
    }
    if (remove[4] == "¶") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Paragraphed", null, "Your roll contains '¶' at the end", "+500 SYM"))
    }

    //One-Symmers (Middle)
    if (remove[2] == "&") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Anded", null, "Your roll contains '&' at the middle", "+500 SYM"))
    }
    if (remove[2] == "_") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Underscored", null, "Your roll contains '_' at the middle", "+500 SYM"))
    }
    //One-Symmers (Middle)[Mathematical]
    if (remove[2] == "<") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Right-operated", null, "Your roll contains '<' at the middle", "+500 SYM"))
    }
    if (remove[2] == ">") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Left-operated", null, "Your roll contains '>' at the middle", "+500 SYM"))
    }
    if (remove[2] == "±") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Equalified", null, "Your roll contains '±' at the middle", "+500 SYM"))
    }
    if (remove[2] == "=") {
      givepoints(500)
      addscore.push(500)
      await adder(addbadge('lowtier', "Equalised", null, "Your roll contains '=' at the middle", "+500 SYM"))
    }

    //Wrapping-Symbols(Different)
    if ((remove[0] == '(') && (remove[4] == ')')
    ) {
      givepoints(20000)
      addscore.push(20000)
      await adder(addbadge('lowtier', "Parenthesis-wrapped", null, "Your roll contains two matching parenthesises at the start and end", "+20,000 SYM"))
    }
    if ((remove[0] == '[') && (remove[4] == ']')
    ) {
      givepoints(20000)
      addscore.push(20000)
      await adder(addbadge('lowtier', "Bracket-wrapped", null, "Your roll contains two matching brackets at the start and end", "+20,000 SYM"))
    }
    if ((remove[0] == '{') && (remove[4] == '}')
    ) {
      givepoints(20000)
      addscore.push(20000)
      await adder(addbadge('lowtier', "Curly-bracket-wrapped", null, "Your roll contains two matching curly-brackets at the start and end", "+20,000 SYM"))
    }
    if ((remove[0] == '«') && (remove[4] == '»')
    ) {
      givepoints(20000)
      addscore.push(20000)
      await adder(addbadge('lowtier', "Gullimet-wrapped", null, "Your roll contains two matching gullimets at the start and end", "+20,000 SYM"))
    }
    if ((remove[0] == '¿') && (remove[4] == '?')
    ) {
      givepoints(20000)
      addscore.push(20000)
      await adder(addbadge('lowtier', "Question-wrapped", null, "Your roll contains two matching question marks at the start and end", "+20,000 SYM"))
    }
    if ((remove[0] == '¡') && (remove[4] == '!')
    ) {
      givepoints(20000)
      addscore.push(20000)
      await adder(addbadge('lowtier', "Exclaim-wrapped", null, "Your roll contains two matching exclaimation marks at the start and end", "+20,000 SYM"))
    }
    //Wrapping-Symbols(Same)
    if ((remove[0] == '"') && (remove[4] == '"')
    ) {
      givepoints(5000)
      addscore.push(5000)
      await adder(addbadge('lowtier', "Quote-wrapped", null, "Your roll contains two identical quotes at the start and end", "+5,000 SYM"))
    }
    if ((remove[0] == '`') && (remove[4] == '`')
    ) {
      givepoints(5000)
      addscore.push(5000)
      await adder(addbadge('lowtier', "Bactick-wrapped", null, "Your roll contains two identical bacticks at the start and end", "+5,000 SYM"))
    }
    if ((remove[0] == '´') && (remove[4] == '´')
    ) {
      givepoints(5000)
      addscore.push(5000)
      await adder(addbadge('lowtier', "Apostrophe-wrapped", null, "Your roll contains two identical apostrophes at the start and end", "+5,000 SYM"))
    }
    if ((remove[0] == '*') && (remove[4] == '*')
    ) {
      givepoints(5000)
      addscore.push(5000)
      await adder(addbadge('lowtier', "Asterisk-wrapped", null, "Your roll contains two identical asterisks at the start and end", "+5,000 SYM"))
    }

    if (remove[0] !== remove[1] && remove[0] !== remove[2] && remove[0] !== remove[3] 
      && remove[1] !== remove[2] && remove[1] !== remove[3] && remove[1] !== remove[4]
      && remove[2] !== remove[0] && remove[2] !== remove[3] && remove[2] !== remove[4]
      && remove[3] !== remove[0] && remove[3] !== remove[1] && remove[3] !== remove[4]
      && remove[4] !== remove[0] && remove[4] !== remove[1] && remove[4] !== remove[2] 
    ) {
      let dissimilarity = Math.floor(Math.random() * 32500000) + 1;
      if (dissimilarity == 1) {
        await timedadder(document.getElementById("rollframe").style.animation = `rarest 5s`, 0)
      sheet.insertRule('#cutscenewrapper {visibility: visible}')
      await timedadder(document.getElementById("cutscenewrapper").style.animation = `appear 4s both`, 0)
      setTimeout(() => {
        document.getElementById("UNIFORMITY_AUDIO").play()
        makeCutsceneAssets('./CutsceneAssets/UNIFORMITY.png', 'UNIFORMITY_PNG', 'pnggroup')
        sheet.insertRule('#UNIFORMITY_PNG {visibility: visible; animation: appear 1.5s both;}')
        sheet.insertRule('#decoysym {visibility: visible; animation: appear 1.5s both;}')
      }, 3000);
      for (let index = 0; index < displayremove.length+1; index++) {
        let decoygen = Math.floor((Math.random() * decoy.length)); 
        sheet.insertRule('#UNIFORMITY_PNG {animation: rollbg 1.5s both 5;}')
        sheet.insertRule('#decoysym {animation: rollbg 1.5s both 5 3s;}')
        await timedadder(decoyroll.push(decoy[decoygen]), 1500)
        document.getElementById("decoysym").innerText = decoy[decoygen]
        if (index == 5) {
          document.getElementById("decoysym").innerText = remove[0]
          sheet.insertRule('#UNIFORMITY_PNG {filter: drop-shadow(0px 0px 8px var(--lightsym))}')
        }
      }
      await timedadder(delay = 10000, 1500)
        await timedadder(document.getElementById("UNIFORMITY_PNG").style.zoom = '175%', 0)
        let dis_dialog = ["Is this the point where it all ends?", "You can only do so much until things cease to exist", "This time however, you will not be left empty handed..."]
        let diszoom = document.getElementById("cutscenewrapper")
        diszoom.style.backgroundImage = 'url(./CutsceneAssets/DIS_BG.png), radial-gradient(var(--lightsym), black)'
        sheet.insertRule('#cutscenewrapper::before {content: ""; position: absolute; top: 0; right: 0; left: 0; bottom: 0; background-image: radial-gradient(transparent 10%, black); background-size: 10%; animation: dis_rollout 9s cubic-bezier(0.34, 1.56, 0.64, 1) 1 reverse both; z-index: 4; transform: rotate(25deg); width: 100%}')
        sheet.insertRule('#cutscenewrapper::after {content: ""; position: absolute; top: 0; right: 0; left: 0; bottom: 0; background-image: radial-gradient(transparent, black, black); background-size: cover; z-index: 4; !important;}')
        await timedadder(document.getElementById("UNIFORMITY_PNG").style.animation = 'disstar 0.5s both', 0)
        const DIS1 = setInterval(() => {
            makeCutsceneAssets('./CutsceneAssets/DIS_STAR_1/DIS_1.png', 'DIS_1', 'pnggroup')
            document.getElementById("DIS_1").style.animation = 'disstar 0s both'
          }, 250);
          const DIS2 = setInterval(() => {
            makeCutsceneAssets('./CutsceneAssets/DIS_STAR_1/DIS_2.png', 'DIS_2', 'pnggroup')
            document.getElementById("DIS_2").style.animation = 'disstar 0s both'
          }, 500);
          const DIS3 = setInterval(() => {
            makeCutsceneAssets('./CutsceneAssets/DIS_STAR_1/DIS_3.png', 'DIS_3', 'pnggroup')
            document.getElementById("DIS_3").style.animation = 'disstar 0s both'
          }, 750);
          const DIS4 = setInterval(() => {
            makeCutsceneAssets('./CutsceneAssets/DIS_STAR_1/DIS_4.png', 'DIS_4', 'pnggroup')
            document.getElementById("DIS_4").style.animation = 'disstar 0s both'
          }, 1000);
        document.getElementById("DISSIMILARITY_AUDIO").play()
        sheet.insertRule('#decoysym {display: none}')
        await timedadder(diszoom.style.animation = 'dis 0.5s both', 1500)
        sheet.insertRule('#typesym {visibility: visible; animation: appear 1.5s both; bottom: 10%; position: absolute; text-shadow: 0px 0px 20px var(--darksym); color: black; font-size: 30px}')
        setTimeout(function() {
          typeWriter(dis_dialog[0]);
        }, 0);
        setTimeout(function() {
          clearInterval(DIS1)
          clearInterval(DIS2)
          clearInterval(DIS3)
          clearInterval(DIS4)
          makeCutsceneAssets('./CutsceneAssets/DISSIMILARITY.png', 'DISSIMILARITY_PNG', 'pnggroup')
          sheet.insertRule('#DISSIMILARITY_PNG {visibility: hidden; filter: drop-shadow(0px 0px 8px var(--lightsym)) invert(85%) !important}')
        }, 7500);
        setTimeout(function() {
          document.getElementById("DISSIMILARITY_PNG").style.visibility = 'visible'
        }, 11250);
        setTimeout(function() {
          typeWriter(dis_dialog[1]);
        }, 12000);
        setTimeout(function() {
          typeWriter(dis_dialog[2]);
        }, 20000);
        await timedadder(null, 24500)
        await timedadder(document.getElementById("cutscenewrapper").style.animation = 'disappear 1.5s both', 0)
        await timedadder(document.getElementById("DISSIMILARITY_PNG").style.animation = 'disappear,rollbg 1.5s both normal,backwards', 0)
        setTimeout(() => {
        sheet.insertRule('#cutscenewrapper, .pnggroup {display: none}')
        }, 2000);
      }
      if (dissimilarity == 1) {
        let sym1 = "x"
        let sym2 = "x"
        let sym3 = "x"
        let sym4 = "x"
        let sym5 = "x" 
      setInterval(() => { 
        do {
          sym1 = decoy[Math.floor((Math.random() * decoy.length))]
          sym2 = decoy[Math.floor((Math.random() * decoy.length))]
          sym3 = decoy[Math.floor((Math.random() * decoy.length))]
          sym4 = decoy[Math.floor((Math.random() * decoy.length))]
          sym5 = decoy[Math.floor((Math.random() * decoy.length))]
        } while (sym1 === sym2 || sym1 === sym3 || sym1 === sym4 || sym1 === sym5 || sym2 === sym3 || sym2 === sym4 || sym2 === sym5 || sym3 === sym4 || sym3 === sym5 || sym4 === sym5); 
        document.getElementById("rand").innerText = sym1 + sym2 + sym3 + sym4 + sym5
      }, 500);
      givepoints(1625000000)
      addscore.push(1625000000)
      await adder(addbadge('hightier', "ETERNATE DISSIMILARITY", "Non-identical", '"You could say that the stars aligned for you, but at what cost?"', "+1,625,000,000 SYM", "1/32,500,000 when getting Non-identical"))
      }
      else {
      givepoints(50)
      addscore.push(50)
      await adder(addbadge('lowtier', "Non-identical", null, "None of the symbols match eachother", "+50 SYM"))
      }
    }

    //Two and more at start
    if ((remove[0] == '>') && (remove[1] == '_')
    ) {
      givepoints(25000)
      addscore.push(25000)
      await adder(addbadge('lowtier', "Terminal", null, "Your roll contains '>_' at the start", "+25,000 SYM"))
    }

    //Hiding badges
    if (remove.includes("&&")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "And", null, "Two consequtive '&' hides in your roll", "+2,500 SYM"))
    }

    if (remove.includes("!?")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Interrobang", null, "The term '!?' hides in your roll", "+2,500 SYM"))
    }

    if (remove.includes("!!")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Interrobang", null, "The term '!!' hides in your roll", "+2,500 SYM"))
    }

    if (remove.includes("**")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Partally filtered", null, "'**' hides in your roll", "+2,500 SYM"))
    }

    if (remove.includes("||")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Or", null, "Two consequtive '|' hides in your roll", "+2,500 SYM"))
    }

    if (remove.includes("//")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Comment", null, "Two consequtive '/' hides in your roll", "+2,500 SYM"))
    }

    if (remove.includes("...")
    ) {
      givepoints(166000)
      addscore.push(166000)
      await adder(addbadge('lowtier', "To be continued", null, "Three consequtive '.' hides in your roll", "+166,000 SYM"))
    }

    if (remove.includes("://")
    ) {
      givepoints(166000)
      addscore.push(166000)
      await adder(addbadge('hightier', "PROTOCOL", null, "The series of symbols repestenting protocols hides in your roll", "+166,000 SYM"))
    }

    if (remove.includes("|¦|")
    ) {
      givepoints(166000)
      addscore.push(166000)
      await adder(addbadge('hightier', "Pandora's box", null, "'|¦|' hides in your roll, what could it be?", "+166,000 SYM"))
    }

    if (remove.includes("][[")
    ) {
      givepoints(166100)
      addscore.push(166100)
      await adder(addbadge('hightier', "Bootleg SYMGOD", null, "Just a mere immitation...", "+166,100 SYM"))
    }

    if (remove.includes("©®¯/")
    ) {
      givepoints(5000700)
      addscore.push(5000700)
      await adder(addbadge('hightier', "Cristiano Ronaldo", null, "The legendary soccer player's motto 'CR7' hides in your roll", "+5,000,700 SYM", "Siuuuuuuuu"))
    }

    if ((remove[0] == '/') && (remove[1] == '*') && (remove[3] == '*') && (remove[4] == '/')
    ) {
      givepoints(12500000)
      addscore.push(12500000)
      await adder(addbadge('hightier', "CSS COMMENT", null, "Your roll is encased in the the CSS comment format ('/*☐*/')", "+12,500,000 SYM", "Cutscene not yet implemented, sorry!"))
    }

    if ((remove[0] == '<') && (remove[1] == '!') && (remove[2] == '_') && (remove[3] == '_')
    ) {
      givepoints(12500000)
      addscore.push(12500000)
      await adder(addbadge('hightier', "HTML COMMENT", null, "Your roll is in the the HTML comment format ('<!__☐')", "+12,500,000 SYM", "'-' was temporarily disabled, will be added back soon! | Cutscene not yet implemented, sorry!"))
    }

    if ((remove[0] == '_') && (remove[2] == '|') && (remove[3] == '/') && (remove[4] == '_')
    ) {
      let finalotus = Math.floor(Math.random() * 177) + 1;
      await timedadder(document.getElementById("rollframe").style.animation = `rarest 5s`, 0)
      sheet.insertRule('#cutscenewrapper {visibility: visible}')
      await timedadder(document.getElementById("cutscenewrapper").style.animation = `appear 4s both`, 0)
      setTimeout(() => {
        document.getElementById("FALLEN_LOTUS_AUDIO").play()
        sheet.insertRule('#decoysym {visibility: visible; animation: appear 1.5s both; color: var(--lightsym); font-size: var(--max); letter-spacing: 20px}')
      }, 1500);
      for (let index = 0; index < displayremove.length; index++) {
        let decoyroll = []
        await timedadder(decoyroll.push(displayremove[index]), 1100)
        document.getElementById("decoysym").innerText += decoyroll
        if (index == 4) {
          document.getElementById("FALLEN_LOTUS_AUDIO_END").play()
          makeCutsceneAssets('./CutsceneAssets/FALLEN_LOTUS.png', 'FALLEN_LOTUS_PNG', 'pnggroup')
          sheet.insertRule('#FALLEN_LOTUS_PNG {visibility: visible; animation: appear,rollbg 1.5s both; opacity: 0.5}')
        }
      }
      await timedadder(null, 2500)
      if (finalotus == 1 || finalotus == 2 || finalotus == 3 || finalotus == 4) {
        sheet.insertRule('#decoysym {display: none}')
        makeCutsceneAssets('./CutsceneAssets/FINALOTUS.png', 'FINALOTUS_PNG', 'pnggroup')
        let finalloutus_dialog = ['"Where mortals with a flaming angst meet the serenity of a peacefelt blooming"', '"May they take their healing forecome to be a newfound, enlightened being..."']
        let finalloutus = document.getElementById("cutscenewrapper")
        document.getElementById("FINALOTUS_AUDIO").play()
        await timedadder(finalloutus.style.animation = 'finalotus 0.2s 3 both', 1000)
        await timedadder(document.getElementById("FINALOTUS_PNG").style.animation = 'finallotusflicker 15s infinite both', 0)
        sheet.insertRule('#typesym {visibility: visible; animation: appear 0.5s both; bottom: 10%; position: absolute; text-shadow: 0px 0px 8px white; color: white; font-size: 30px}')
        setTimeout(function() {
          typeWriter(finalloutus_dialog[0]);
        }, 0);
        setTimeout(function() {
          typeWriter(finalloutus_dialog[1]);
        }, 8500);
        await timedadder(null, 15000)
        makeCutsceneAssets('./CutsceneAssets/FINALOTUS_END.png', 'FINALOTUS_END', 'pnggroup')
        await timedadder(document.getElementById("FINALOTUS_END").style.animation = 'disappear,rollbg 1.5s both normal,backwards', 0)
      }
      await timedadder(document.getElementById("cutscenewrapper").style.animation = 'disappear 1.5s both', 0)
      setTimeout(() => {
        sheet.insertRule('#cutscenewrapper, .pnggroup {display: none}')
      }, 2000);
      if (finalotus == 1 || finalotus == 2 || finalotus == 3 || finalotus == 4) {
      document.getElementById("rand").innerText = "_\u{005C}|/_"
      givepoints(555555000)
      addscore.push(555555000)
      await adder(addbadge('hightier', "FINALOTUS", null, '"Let it be your core virtue"', "+555,555,000 SYM", "1/44.25 when getting FALLEN LOTUS"))
      }
      else {
      givepoints(12555000)
      addscore.push(12555000)
      await adder(addbadge('hightier', "FALLEN LOTUS", null, "Your roll is '_☐|/_'", "+12,555,000 SYM", "While your roll is treasured indeed, something deeper might ensue the next time you'll encounter this..."))
      }
    }

    //Vertical emoticons 
    if (remove.includes(":)")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Happy", null, "A happy smiley is in your roll", "+2,500 SYM"))
    }

    if (remove.includes(":(")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Sad", null, "A sad smiley is in your roll", "+2,500 SYM"))
    }

    if (remove.includes(":|")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Neutral", null, "A neutral smiley is in your roll", "+2,500 SYM"))
    }

    if (remove.includes(":/")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Slopey", null, "A slopey smiley is in your roll", "+2,500 SYM"))
    }

    if (remove.includes(":>")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Happier", null, "A happier smiley is in your roll", "+2,500 SYM"))
    }

    if (remove.includes(":<")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Sadder", null, "A sadder smiley is in your roll", "+2,500 SYM"))
    }

    if (remove.includes(":}")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Happy-curly", null, "A happy smiley which is curly in your roll", "+2,500 SYM"))
    }

    if (remove.includes(":{")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Sad-curly", null, "A sad smiley which is curly in your roll", "+2,500 SYM"))
    }

    if (remove.includes(":]")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Happy-brackety", null, "A happy smiley which is brackety in your roll", "+2,500 SYM"))
    }

    if (remove.includes(":[")
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Sad-brackety", null, "A sad smiley which is brackety in your roll", "+2,500 SYM"))
    }

    if (remove.includes(">:)")
    ) {
      givepoints(166000)
      addscore.push(166000)
      await adder(addbadge('hightier', "Menacing-happy", null, "A happy smiley which is menacing in your roll", "+166,000 SYM"))
    }

    if (remove.includes(">:(")
    ) {
      givepoints(166000)
      addscore.push(166000)
      await adder(addbadge('hightier', "Menacing-sad", null, "A sad smiley which is menacing in your roll", "+166,000 SYM"))
    }

    if (remove.includes(":|)")
    ) {
      givepoints(166000)
      addscore.push(166000)
      await adder(addbadge('hightier', ":D", null, "A ':D' is in your roll", "+166,000 SYM"))
    }

    if (remove.includes(":¦<")
    ) {
      givepoints(166000)
      addscore.push(166000)
      await adder(addbadge('hightier', "Cat", null, "A cat is in your roll", "+166,000 SYM"))
    }

    if (remove.includes("¶:|")
    ) {
      givepoints(166000)
      addscore.push(166000)
      await adder(addbadge('hightier', "The Hat Man", null, "The Hat Man is in your roll", "+166,000 SYM"))
    }

    if (remove.includes(":¬}")
    ) {
      givepoints(166000)
      addscore.push(166000)
      await adder(addbadge('hightier', "Nose Dude", null, "A Nose dude is in your roll", "+166,000 SYM"))
    }

    if (remove.includes("|[/")
    ) {
      givepoints(166000)
      addscore.push(166000)
      await adder(addbadge('hightier', "Blindfold", null, "A blindfold is in your roll", "+166,000 SYM"))
    }

    if (remove.includes("}<>") || remove.includes("<>{")
    ) {
      givepoints(83000)
      addscore.push(83000)
      await adder(addbadge('lowtier', "Fish", null, "A fish is in your roll", "+83,000 SYM"))
    }

    if (remove.includes("¤:{]")
    ) {
      givepoints(5000000)
      addscore.push(5000000)
      await adder(addbadge('hightier', "ALMIGHTY JUDGE", null, "An almighty judge is in your roll", "+5,000,000 SYM"))
    }

    if (remove.includes("[#:|)")
    ) {
      givepoints(500000210)
      addscore.push(500000210)
      await adder(addbadge('hightier', "ARMINBOOM HIMSELF", null, "I MANIFEST IN YOUR ROLL...", "+500,000,210 SYM", "It is me, Arminboom"))
    }

    //Horizontal expressions
    if (((remove[0] == "[") || (remove[0] == "{") || (remove[0] == "(")) &&
        ((remove[2] == "_") || (remove[2] == "-") || (remove[2] == ".") || (remove[2] == "~") || (remove[2] == "¬")) &&
        ((remove[4] == "]") || (remove[4] == "}") || (remove[4] == ")")) &&
        (remove[1] == remove[3]) && (remove[0] == remove[4])
    ) {
      givepoints(10000000)
      addscore.push(10000000)
      await adder(addbadge('hightier', "FULL EXPRESSION", "Expression", "Two wrapping marks acting as the face, the middle acting as a mouth and the two inner symbols acting as eyes, thus creating a full expression purely from symbols", "+10,000,000 SYM", "Cutscene not yet inplemented, sorry!"))
    }
    else if (((remove[0] == "[") || (remove[0] == "{") || (remove[0] == "(")) &&
        ((remove[2] == "_") || (remove[2] == "-") || (remove[2] == ".") || (remove[2] == "~") || (remove[2] == "¬")) &&
        ((remove[4] == "]") || (remove[4] == "}") || (remove[4] == ")")) && 
        (remove[0] == remove[4])
    ) {
      givepoints(500000)
      addscore.push(500000)
      await adder(addbadge('hightier', "Expression", null, "Two wrapping marks acting as the face, and the middle acting as a mouth, this creates an expression purely from symbols", "+500,000 SYM"))
    }

    if (remove.includes("(¬.-)")
    ) {
      givepoints(505050500)
      addscore.push(505050500)
      await adder(addbadge('hightier', "Coney", null, "Exactly '(¬.-)', one of my OC's", "+505,050,500 SYM", ":traffic_cone:"))
    }

    // Letters and numbers

    if (remove.includes("µ") || remove.includes("§") || remove.includes("¢") || remove.includes("@") ||
        remove.includes("¡") || remove.includes("£") || remove.includes("¶") || remove.includes("¥") ||
        remove.includes("¤") 
    ) {
      givepoints(50)
      addscore.push(50)
      await adder(addbadge('lowtier', "A letter within", null, "At least one symbol in your roll resembles a letter", "+50 SYM"))
    }

    if (remove.includes("¶") || remove.includes("}") || remove.includes("?") ||
        remove.includes("$") || remove.includes("¤") 
    ) {
      givepoints(75)
      addscore.push(75)
      await adder(addbadge('lowtier', "A number within", null, "At least one symbol in your roll resembles a number", "+75 SYM"))
    }

    if (remove.includes("¶") || remove.includes("¤") 
    ) {
      givepoints(200)
      addscore.push(200)
      await adder(addbadge('lowtier', "Both within", "A number within & A letter within", "At least one symbol is included in you roll that can resemble a number or a letter", "+200 SYM"))
    }

    if (remove.includes("¶") && remove.includes("¤") && remove.includes("§") &&  remove.includes("$")
    ) {
      givepoints(375000)
      addscore.push(375000)
      await adder(addbadge('hightier', "CONSTRUCTOR WITHIN", "A number within & A letter within", "All symbols in you roll that can resemble a number or a letter are included at least once", "+375,000 SYM"))
    }

    if (remove.includes("@¢@¡§") || remove.includes("@¢¢@§") || remove.includes("@¢¢¤¥") || remove.includes("@£¢¡@") || remove.includes("@¡¥££") || remove.includes("@¶µ@£") || remove.includes("@¶µ@§") || remove.includes("@§§@¡") || remove.includes("@§§@¥") || remove.includes("@§§£§") ||
        remove.includes("@¥@¥@") || 
        remove.includes("¢@¢@¤") || remove.includes("¢@¢@§") || remove.includes("¢@£¢@") || remove.includes("¢@£§£") || remove.includes("¢@¢@§") || remove.includes("¢@£¢@") || remove.includes("¢@£§£") || remove.includes("¢@§@§") || remove.includes("¢@§¢¤") || remove.includes("¢@§£§") ||
        remove.includes("¢@§µ§") || remove.includes("¢@µ§@") || remove.includes("¢@µ§£") || remove.includes("¢£@§£") || remove.includes("¢£§§£") || remove.includes("¢¡§¢¤") || remove.includes("¢¡§§¥") || remove.includes("¢¤¢@§") || remove.includes("¢¤¢¢¡") || remove.includes("¢¤¢¢¤") ||
        remove.includes("¢¤¢¤@") || remove.includes("¢¤¢¤§") || remove.includes("¢¤¤££") || remove.includes("¢¤¤£¥") || remove.includes("¢¤¶µ¡") || remove.includes("¢¤§£µ") || remove.includes("¢¤§£§") || remove.includes("¢¤§£¥") || remove.includes("¢¤§£¥") || remove.includes("¢µ§£¢") ||
        remove.includes("¢µ§§¤") || remove.includes("¢¥¢@§") || 
        remove.includes("£@§£§") || remove.includes("£¶µ£§") || remove.includes("£§§@¥") || remove.includes("£§§£§") || remove.includes("£¥@§§") ||
        remove.includes("¡§§£¡") || remove.includes("¡§§µ£") ||
        remove.includes("¤@§£§") || remove.includes("¤@§¡§") || remove.includes("¤¤§£§") || remove.includes("¤§§¡@") ||
        remove.includes("¶µ@§¡") || remove.includes("¶µ@§§") || remove.includes("¶µ@¥§") || remove.includes("¶µ£µ£") || remove.includes("¶µ£¥§") ||
        remove.includes("§@¡¢£") || remove.includes("§@¡¢§") || remove.includes("§@§§£") || remove.includes("§@§§¥") || remove.includes("§@µ¢£") || remove.includes("§¢¥£§") || remove.includes("§£@§£") || remove.includes("§£@§£") || remove.includes("§£¢¢¤") || remove.includes("§£¡§£") ||
        remove.includes("§£§£¥") || remove.includes("§£§§@") || remove.includes("§¡§£§") || remove.includes("§¡§§¥") || remove.includes("§¤§@§") || remove.includes("§¤§£§") || remove.includes("§¤µ¢£") || remove.includes("§¤µ§£") || remove.includes("§¤¥@§") || remove.includes("§µ¢¢¡") ||
        remove.includes("§µ§£§") || remove.includes("§µ§µ§") || remove.includes("§¥¢££") || remove.includes("§¥¢£§") ||
        remove.includes("µ§¶µ£") ||
        remove.includes("¥@¢¢@") || remove.includes("¥£§£§") || remove.includes("¥µ¢@§") || remove.includes("¥µ¢¢@") 
    ) {
      givepoints(5320000)
      addscore.push(5320000)
      await adder(addbadge('hightier', "VALID WITHIN ALL", null, "From the available letters, your roll contains a valid 5 letter word", "+5,320,000 SYM"))
    }

    if (remove.includes("@¢@¡") || remove.includes("@¢¢@") || remove.includes("@¢£§") || remove.includes("@£§¢") || remove.includes("@¡@§") || remove.includes("@¡@§") || remove.includes("@§¢¡") || remove.includes("@§£@") || remove.includes("@µ@§") || remove.includes("@¥£§") ||
        remove.includes("¢@@§") || remove.includes("¢@¢@") || remove.includes("¢@§@") || remove.includes("¢@§£") || remove.includes("¢@¥§") || remove.includes("¢£@§") || remove.includes("¢£¢@") || remove.includes("¢££§") || remove.includes("¢££§") || remove.includes("¢£§§") ||
        remove.includes("¢¤¢@") || remove.includes("¢¤¢¤") || remove.includes("¢¤¤§") || remove.includes("¢¤§§") || remove.includes("¢¤¥§") || remove.includes("¢µ£§") || remove.includes("¢µ§§") ||
        remove.includes("£@§£") || remove.includes("£@§¥") || remove.includes("£@µ§") || remove.includes("£¢¢£") || remove.includes("£¢¢¤") || remove.includes("£¢¤§") || remove.includes("£¢µ§") || remove.includes("£§£§") || remove.includes("£§§£") || remove.includes("£¤µ¡") || 
        remove.includes("£¥@§") || remove.includes("£¥£§") ||
        remove.includes("¡¢£§") || remove.includes("¡§¤§") ||
        remove.includes("¤¢@§") || remove.includes("¤¤§£") || remove.includes("¤¤§¥") || remove.includes("¤§£§") || remove.includes("¤§§@") || remove.includes("¤¥£§") ||
        remove.includes("¶µ@¡") || remove.includes("¶µ@¥") || remove.includes("¶µ£¥") ||
        remove.includes("§@¢§") || remove.includes("§@¡¢") || remove.includes("§@¡§") || remove.includes("§@¥§") || remove.includes("§¢¥£") || remove.includes("§£@§") || remove.includes("§£¢¤") || remove.includes("§£¢§") || remove.includes("§££§") || remove.includes("§£¡§") ||
        remove.includes("§£§£") || remove.includes("§£§§") || remove.includes("§£¥§") || 
        remove.includes("µ£¥§") || remove.includes("µ§£§") || 
        remove.includes("¥@¥§") || remove.includes("¥£@§") || remove.includes("¥¤µ§") 
    ) {
      givepoints(143000)
      addscore.push(143000)
      await adder(addbadge('hightier', "Valid within 4 letters", null, "From the available letters, your roll contains a valid 4 letter word", "+143,000 SYM"))
    }

    if (remove.includes("@@§") || remove.includes("@¢£") || remove.includes("@¡@") || remove.includes("@¡§") || remove.includes("@§§") || remove.includes("@µ@") || remove.includes("@µ£") || remove.includes("@¥@") || remove.includes("@¥£") || remove.includes("@¥µ") ||
        remove.includes("¢@@") || remove.includes("¢££") || remove.includes("¢££") || remove.includes("¢¡§") || remove.includes("¢¤¤") || remove.includes("¢¤§") || remove.includes("¢¤¥") || remove.includes("¢µ£") ||
        remove.includes("£@§") || remove.includes("£@µ") || remove.includes("£¢¤") || remove.includes("£¢µ") || remove.includes("£¥£") ||
        remove.includes("¡¢£") || remove.includes("¡¢¥") || remove.includes("¡¤§") || remove.includes("¡§¤") || 
        remove.includes("¤£§") || remove.includes("¤¡§") || remove.includes("¤¤§") || remove.includes("¤§£") || remove.includes("¤µ§") || remove.includes("¤¥£") || remove.includes("¤¥§") ||
        remove.includes("¶¡§") || remove.includes("¶µ@") ||
        remove.includes("§@£") || remove.includes("§@¡") || remove.includes("§@µ") || remove.includes("§@¥") || remove.includes("§£@") || remove.includes("§£¢") || remove.includes("§££") || remove.includes("§£¡") || remove.includes("§£¥") || remove.includes("§¡¢") ||
        remove.includes("§£¥") || remove.includes("§£§") || remove.includes("§¤¢") || remove.includes("§¤§") || remove.includes("§¤¥") || remove.includes("§µ£") || remove.includes("§µ¶") || remove.includes("§µ¡") || remove.includes("§µ§") || remove.includes("§¥£") ||
        remove.includes("µ£¥") || remove.includes("µ§£") || 
        remove.includes("¥@£") || remove.includes("¥@§") || remove.includes("¥@¥") || remove.includes("¥£@") || remove.includes("¥£§") || remove.includes("¥¤µ") || remove.includes("¥µ§")
    ) {
      givepoints(7700)
      addscore.push(7700)
      await adder(addbadge('lowtier', "Valid within 3 letters", null, "From the available letters, your roll contains a valid 3 letter word", "+7,700 SYM"))
    }

    if (remove.includes("@£") || remove.includes("@¡") || remove.includes("@¤") || remove.includes("@§") || remove.includes("@¥") ||
        remove.includes("£§") || remove.includes("£¥") ||
        remove.includes("¡¤") || remove.includes("¡§") || 
        remove.includes("¤£") || remove.includes("¤¡") || remove.includes("¤¤") || remove.includes("¤§") || remove.includes("¤¥") ||
        remove.includes("¶¡") ||
        remove.includes("§¡") || remove.includes("§¤") || 
        remove.includes("µ¡") || remove.includes("µ§") || 
        remove.includes("¥£") || remove.includes("¥¡") || remove.includes("¥¤")
    ) {
      givepoints(350)
      addscore.push(350)
      await adder(addbadge('lowtier', "Valid within 2 letters", null, "From the available letters, your roll contains a valid 2 letter word", "+350 SYM"))
    }

    if (remove.includes("¤¤") || remove.includes("$$") || remove.includes("¶$") || remove.includes("¶¶") 
    ) {
      givepoints(2500)
      addscore.push(2500)
      await adder(addbadge('lowtier', "Meaningful within 2 numbers", null, "From the available numbers, your roll contains a meaningful 2 digit number", "+2,500 SYM"))
    }

    if (remove.includes("¤¤¤") || remove.includes("}¤}") || remove.includes("¶¶¶") 
    ) {
      givepoints(166000)
      addscore.push(166000)
      await adder(addbadge('hightier', "Meaningful within 3 numbers", null, "From the available numbers, your roll contains a meaningful 3 digit number", "+166,000 SYM"))
    }

    if (remove.includes("}$?¶") || remove.includes("¶?$}") 
    ) {
      givepoints(5000000)
      addscore.push(5000000)
      await adder(addbadge('hightier', "Meaningful within 4 numbers", null, "From the available numbers, your roll contains a meaningful 4 digit number", "+5,000,000 SYM"))
    }

    if (remove.includes("¤}$?¶") || remove.includes("¶?$}¤") 
    ) {
      givepoints(250000000)
      addscore.push(250000000)
      await adder(addbadge('hightier', "MEANINGFUL WITHIN ALL", null, "From the available numbers, your roll contains a meaningful 5 digit number", "+250,000,000 SYM", "Cutscene not yet inplemented, sorry!"))
    }

    let symdlerolltoken = Math.floor(Math.random() * 13750) + 1;
    if (symdlerolltoken == 1
    ) {
      await timedadder(document.getElementById("rollframe").style.animation = `rarest 5s`, 0)
      sheet.insertRule('#cutscenewrapper {visibility: visible}')
      await timedadder(document.getElementById("cutscenewrapper").style.animation = `appear 4s both`, 0)
      setTimeout(() => {
        customText("GG.")
        makeCutsceneAssets('./CutsceneAssets/SRT.png', 'SRT_PNG', 'pnggroup')
        sheet.insertRule('#SRT_PNG {visibility: visible; animation: appear 1.5s both; top: 10%;}')
        sheet.insertRule('.customtext {visibility: visible; animation: appear 1.5s both;}')
      }, 3000);
      await timedadder(null, 7500)
      await timedadder(document.getElementById("cutscenewrapper").style.animation = 'disappear 1.5s both', 0)
      await timedadder(document.getElementById("SRT_PNG").style.animation = 'disappear 1.5s both', 0)
      setTimeout(() => {
        sheet.insertRule('#cutscenewrapper, .pnggroup {display: none}')
      }, 2000);
      givepoints(6875000)
      addscore.push(6875000)
      await adder(addbadge('hightier', "SYMDLE ROLL TOKEN", null, "You rolled the chance to get a Pirate Shop Token", "+6,875,000 SYM", "...too bad it was in SYMdle"))
    }

    let AA = Math.floor(Math.random() * 2000) + 1;
    if (AA == 1
    ) {
      givepoints(100000)
      addscore.push(100000)
      await adder(addbadge('hightier', "Armin's Approval", null, "Hi I like your roll", "+100,000 SYM", "1/2000 from a roll, special occasion exclusive", Default))
    }

    let SYMGOD = Math.floor(Math.random() * 20000000) + 1;
    if (SYMGOD == 1
    ) {
      givepoints(1000000000)
      addscore.push(1000000000)
      await adder(addbadge('hightier', "SYMGOD", "THE ONE AND ONLY", "The creator of all symbols right before your eyes", "+1,000,000,000 SYM", "1/20,000,000 from a roll | Cutscene not yet inplemented, sorry!"))
    }
    
    setTimeout(() => {
      var finalcheck = +document.getElementById("gain").innerText;
      console.log(finalcheck)
      sheet.insertRule('#button2 {display: block; animation-name: appear; animation-duration: 0.5s;}');
      sheet.insertRule('#rarity {visibility: visible; animation-name: appear; animation-duration: 0.5s;}');
      stopped = true
      if (finalcheck <= 100 && stopped == true) {
        document.getElementById("NoTier").play()
        document.getElementById("body").style.animation = "null"
        document.getElementById("body").style.animation = "abysmal 5s cubic-bezier(0, 2, 1, 0.8)"
        let mrs_a = Math.floor(Math.random() * 10000) + 1;
        if (finalcheck <= 100 && mrs_a == 1) {
          abyssa()
        }
      }
    }, delay);

    async function abyssa() {
      let abyssa_dialog = ['"I will be your saviour, let me guide you to destiny..."']
      await timedadder(document.getElementById("rollframe").style.animation = `rarest 5s`, 0)
      sheet.insertRule('#cutscenewrapper {visibility: visible}')
      await timedadder(document.getElementById("cutscenewrapper").style.animation = `appear 4s both`, 0)
      setTimeout(() => {
        document.getElementById("MRS_A_AUDIO").play()
        typeWriter(abyssa_dialog[0])
        makeCutsceneAssets('./CutsceneAssets/MRS_A.png', 'MRS_A_PNG', 'pnggroup')
        sheet.insertRule('#MRS_A_PNG {visibility: visible; animation: appear 1.5s both; filter: drop-shadow(0px 0px 8px var(--lightsym))}')
        sheet.insertRule('#typesym {visibility: visible; animation: appear 1.5s both; color: var(--darkersym); font-size: var(medium); text-align: center; text-shadow: 0px 0px 8px var(--lightsym)}')
      }, 3000);
      await timedadder(null, 5000)
      await timedadder(delay = 10000, 2500)
      await timedadder(document.getElementById("cutscenewrapper").style.animation = 'disappear 1.5s both', 0)
      await timedadder(document.getElementById("MRS_A_PNG").style.animation = 'disappear 1.5s both', 0)
      setTimeout(() => {
        sheet.insertRule('#cutscenewrapper, .pnggroup {display: none}')
      }, 2000);
      givepoints(10000000)
      addscore.push(10000000)
      await adder(addbadge('hightier', "ABYSSA'S BLESSING", null, '"And may you rest now..."', "+10,000,000 SYM", "1 in 10,000 from ABYSMAL"))
      }
    
    function Default() {
      return displayremove
    }

    function addbadge(classname, maintext, extrabadges, subtext, symindicator, extratext, filterer) {
      const div = document.createElement('div')
      div.setAttribute('class', classname)
      const h2 = document.createElement('h2')
      h2.textContent = maintext
      const h3 = document.createElement('h3')
      h3.textContent = extrabadges
      function condcheck(filterer) {
        let temp = Array.from(displayremove).filter(Default ?? filterer).filter(char => char !== ',') 
        if (filterer != null) {
          let newArr = temp.map(x => !filterer(x) ? " " : x).filter(char => char !== ',').join("");
          const p = document.createElement('p')
          p.setAttribute('class', "condition highlight")
          p.textContent = newArr
          setTimeout(() => {
            document.getElementById("badgesection").prepend(p)
            wrap(p, div)
          }, delay);
          return displayremove
        }
        return displayremove
      }
      const pfa = document.createElement('p')
      pfa.setAttribute('class', "condition")
      pfa.textContent = condcheck(filterer)
      const h5 = document.createElement('h5')
      h5.textContent = subtext
      const h6 = document.createElement('h6')
      h6.textContent = symindicator
      const h4 = document.createElement('h4')
      h4.textContent = extratext

      setTimeout(() => {
        document.getElementById("badgesection").prepend(div)
        document.getElementById("badgesection").prepend(h2)
        document.getElementById("badgesection").prepend(h3)
        document.getElementById("badgesection").prepend(pfa)
        document.getElementById("badgesection").prepend(h5)
        document.getElementById("badgesection").prepend(h6)
        document.getElementById("badgesection").prepend(h4)
      }, delay); 

    setTimeout(() => {
      wrap(h2, div)
      wrap(h3, div)
      wrap(pfa, div)
      wrap(h5, div)
      wrap(h6, div)
      wrap(h4, div)
    }, delay);
    }

    async function givepoints(num) {
      let animate = document.getElementById("rollframe")
      let sum = 0
      async function cutscene(time, name) {
        await timedadder(delay = time*2, 0)
        await timedadder(animate.style.animation = `${name} ${time}ms`, 0)
        await timedadder(delay = time, time)
        animate.style.animation = "none"
      }
      async function addscorefunc(num) {
          await timedadder(sum += num, 0)
      }
      addscore.forEach(addscorefunc)
      setTimeout(() => {
        console.log(addscore.sort(function(a, b){return b - a}))
      }, delay);
      if (num >= 10000000) {
        setTimeout(() => {
          document.getElementById("FinalistTier").play()
          document.getElementById("FinalistTier").currentTime = 0
        }, 750);
        cutscene(1000, "rarest")
        }
      else if (num >= 3000000) {
        setTimeout(() => {
          document.getElementById("HyperialTier").play()
          document.getElementById("HyperialTier").currentTime = 0
        }, 1000+delay);
        cutscene(1000, "rarest")
        }
      else if (num >= 500000) {
        setTimeout(() => {
          document.getElementById("AscendedTier").play()
          document.getElementById("AscendedTier").currentTime = 0
        }, 750+delay);
        cutscene(750, "rarer")
        }
      else if (num >= 100000) {
        setTimeout(() => {
          document.getElementById("ExaltedTier").play()
          document.getElementById("ExaltedTier").currentTime = 0
        }, 750+delay);
        cutscene(750, "rarer")
        }
      else if (num >= 50000) {
        setTimeout(() => {
          document.getElementById("FabledTier").play()
          document.getElementById("FabledTier").currentTime = 0
        }, 750+delay);
        cutscene(750, "rarer")
        }
      else if (num >= 17500) {
        setTimeout(() => {
          document.getElementById("ExoticTier").play()
          document.getElementById("ExoticTier").currentTime = 0
        }, 500+delay);
        cutscene(500, "rare")
        }
      else if (num >= 7500) {
        setTimeout(() => {
          document.getElementById("NobleTier").play()
          document.getElementById("NobleTier").currentTime = 0
        }, 500+delay);
        cutscene(500, "rare")
        }
      else if (num >= 2500) {
        setTimeout(() => {
          document.getElementById("UniqueTier").play()
          document.getElementById("UniqueTier").currentTime = 0
        }, 500+delay);
        cutscene(500, "rare")
        }
      else if (num >= 1000) {
        setTimeout(() => {
          document.getElementById("UnusualTier").play()
          document.getElementById("UnusualTier").currentTime = 0
        }, 500);
        }
      else if (num >= 300) {
        setTimeout(() => {
          document.getElementById("UsualTier").play()
          document.getElementById("UsualTier").currentTime = 0
        }, 500);
        }
      return setTimeout(() => {
        for (let index = 0; index < delay/10; index++) {
          setTimeout(() => {
            sum += zero = Math.round(Math.trunc(num/(delay/10)))
            document.getElementById("gain").innerHTML = sum

            if (sum >= 10000000) {
              document.getElementById("rarity").innerHTML = "FINALIST"
              sheet.insertRule('#rand, #symscore, #rarity {text-shadow: 0px 0px 8px var(--lightsym), 0px 0px 8px var(--lightsym), 0px 0px 8px var(--lightsym);}')
            }
            else if (sum >= 3000000) {
              document.getElementById("rarity").innerHTML = "Hyperial"
            }
            else if (sum >= 500000) {
              document.getElementById("rarity").innerHTML = "Ascended"
            }
            else if (sum >= 100000) {
              document.getElementById("rarity").innerHTML = "Exalted"
            }
            else if (sum >= 50000) {
              document.getElementById("rarity").innerHTML = "Fabled"
            }
            else if (sum >= 17500) {
              document.getElementById("rarity").innerHTML = "Exotic"
            }
            else if (sum >= 7500) {
              document.getElementById("rarity").innerHTML = "Noble"
            }
            else if (sum >= 2500) {
              document.getElementById("rarity").innerHTML = "Unique"
            }
            else if (sum >= 1000) {
              document.getElementById("rarity").innerHTML = "Unusual"
            }
            else if (sum >= 300) {
              document.getElementById("rarity").innerHTML = "Usual"
            }
            else if (sum > 100) {
              document.getElementById("rarity").innerHTML = "Bad"
            }
            else if (sum <= 100) {
              document.getElementById("rarity").innerHTML = "ABYSMAL"
            }
            else if (sum == 0) {
              document.getElementById("rarity").innerHTML = "Naaah bro set an invalid value"
            }
          }, index*(0.15+index/12));
        }
      }, delay);
    }
  }
  await checker();
  }
  generator();

  sheet.insertRule('footer {animation-name: down, smaller; animation-duration: 0.5s; animation-fill-mode: both; zoom: 60%;}');
  sheet.insertRule('#nav {animation-name: up, smaller; animation-duration: 0.5s; animation-fill-mode: both; zoom: 60%;}');
  sheet.insertRule('#rand {animation-name: size, reveal-disappear, reveal-appear; animation-duration: 0.5s; animation-delay: 0s, 0s, 2.5s; animation-iteration-count: 1, 5, 1; animation-fill-mode: both; visibility: visible}');
  sheet.insertRule('body {animation-name: rollbg; animation-duration: 0.5s; animation-fill-mode: both; animation-iteration-count: 1;}');
  sheet.insertRule('.disappear {display: none;}');
  sheet.insertRule('.hide {visibility: hidden}');
  setTimeout(() => {
    sheet.insertRule('#symscore {visibility: visible; animation-name: appear; animation-duration: 0.5s;}')
  }, delay*6);
}
