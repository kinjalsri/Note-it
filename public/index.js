const darkButton = document.querySelector('[data-key="dark-toggle"]');
let keysPressed = {};
const editor = document.querySelector('.editor');



/* darkButton.addEventListener('click',()=>{
    document.body.classList.toggle('dark-mode');
    darkButton.classList.toggle('active');

}); */

function toggleDarkMode() {


      document.body.classList.toggle("dark-mode");
      document.querySelector('h1').classList.toggle('active');
      darkButton.classList.toggle("active");
      keysPressed = {}; 
      darkButton.textContent= document.body.classList.contains("dark-mode") ? "Light Mode" : "Dark Mode";
    }

darkButton.addEventListener("click", toggleDarkMode);    

document.addEventListener('keydown',(e)=>{
    keysPressed[e.key.toLowerCase()] = true;

    if(keysPressed['a'] && keysPressed['w']){
        toggleDarkMode();
    }
});

const stamp = document.querySelector('[data-key="stamp"]');

function stampPaste()
{

  editor.innerHTML += '||-//';   // use innerHTML
  keysPressed = {};
}




stamp.addEventListener("click", stampPaste);    


document.addEventListener('keydown',(e)=>{
    keysPressed[e.key.toLowerCase()] = true;

    if(keysPressed['k'] && keysPressed['t']){
       stampPaste();
    }
});

const bluebutton= document.querySelector('[data-key="blue-toggle"]'); 

function toggleBlueMode() 
{
      document.body.classList.toggle("blue-mode");
    
      document.querySelector('h1').classList.toggle('active');
      bluebutton.classList.toggle("active");
      keysPressed = {}; 
      bluebutton.textContent= document.body.classList.contains("blue-mode") ? "Pink Mode" : "Blue Mode";
    

}

bluebutton.addEventListener("click", toggleBlueMode);

document.addEventListener('keydown',(e)=>{
    keysPressed[e.key.toLowerCase()] = true;

    if(keysPressed['control'] && keysPressed['b'])
    {
        toggleBlueMode();
    }
});





const pinkbutton = document.querySelector('[data-key="pink-high"]');


function pinkHighlight() {
  const selection = window.getSelection();
  if (selection.rangeCount > 0) {
    const range = selection.getRangeAt(0);

    if (!range.collapsed && document.querySelector('.editor').contains(range.commonAncestorContainer)) {
      // find the parent element of the selection
      let parent = range.commonAncestorContainer.parentNode;

      // case 1: already highlighted → remove highlight
      if (parent.classList && parent.classList.contains("pink-high")) {
        const textNode = document.createTextNode(parent.textContent);
        parent.replaceWith(textNode);
      } 
      // case 2: not highlighted → add highlight
      else {
        const span = document.createElement("span");
        span.classList.add("pink-high");
        range.surroundContents(span);
      }
    }
  }

  keysPressed = {};
}



pinkbutton.addEventListener("click", pinkHighlight);


document.addEventListener('keydown', (e) => {
  keysPressed[e.key.toLowerCase()] = true;

  if (keysPressed['h'] && keysPressed['p']) {
    e.preventDefault();
    pinkHighlight();
  }
});

document.addEventListener('keyup', (e) => {
  delete keysPressed[e.key.toLowerCase()];
});





const boldbutton = document.querySelector('[data-key="bold-text"]');

function boldText()
{
    const selection = window.getSelection();
    if(selection.rangeCount > 0)
    {
        const range = selection.getRangeAt(0);

        if(!range.collapsed && document.querySelector('.editor').contains(range.commonAncestorContainer))
        {
            let parent = range.commonAncestorContainer.parentNode;

            if(parent.classList && parent.classList.contains("bold-text"))
            {
                const textNode = document.createTextNode(parent.textContent);
                parent.replaceWith(textNode);
            }
            else
            {
                const strong = document.createElement("strong");
                strong.classList.add("bold-text");
                range.surroundContents(strong);
            }
        }
    }

    keysPressed = {};   
}

boldbutton.addEventListener("click", boldText);
document.addEventListener('keydown',(e)=>{
    keysPressed[e.key.toLowerCase()] = true;

    if(keysPressed['b'] && keysPressed['l'])
    {
        e.preventDefault();
        boldText();
    }
});

document.addEventListener('keyup',(e)=>{
    delete keysPressed[e.key.toLowerCase()];
});     

const saveButton = document.querySelector('[data-key="save"]');

// --- Save function ---
function saveNote() {
  const content = editor.innerHTML;
  localStorage.setItem("note", content);   // save
  alert("Note saved!"); // optional feedback
  keysPressed = {};
}

// --- Load saved note on page load ---
window.addEventListener("load", () => {
  const savedNote = localStorage.getItem("note");
  if (savedNote) {
    editor.innerHTML = savedNote;  // restore
  }
});

// --- Save button ---
saveButton.addEventListener("click", saveNote);

// --- Keyboard shortcut: Ctrl + S ---
document.addEventListener("keydown", (e) => {
  keysPressed[e.key.toLowerCase()] = true;

  if (e.ctrlKey && e.key.toLowerCase() === "s") {
    e.preventDefault();  // stop browser's "Save Page"
    saveNote();
  }
});