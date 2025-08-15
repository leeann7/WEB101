/*** Dark Mode ***
  
  Purpose:
  - Use this starter code to add a dark mode feature to your website.

  When To Modify:
  - [ ] Project 5 (REQUIRED FEATURE) 
  - [ ] Any time after
***/

// Step 1: Select the theme button
let themeButton = document.getElementById("theme-button");

// Step 2: Write the callback function
const toggleDarkMode = () => {
    document.body.classList.toggle("dark-mode");

    // This section will run whenever the button is clicked
}

// Step 3: Register a 'click' event listener for the theme button,
//             and tell it to use toggleDarkMode as its callback function

themeButton.addEventListener("click", toggleDarkMode);

/*** Form Handling [PLACEHOLDER] [ADDED IN UNIT 6] ***/
/*** Form Validation [PLACEHOLDER] [ADDED IN UNIT 7] ***/
/*** Animations [PLACEHOLDER] [ADDED IN UNIT 8] ***/
/*** Success Modal [PLACEHOLDER] [ADDED IN UNIT 9] ***/



// Step 1: Add your query for the submit RSVP button here
let submitButton = document.getElementById("rsvp-button");

const addParticipant = (event) => {
    // Step 2: Write your code to manipulate the DOM here
    const formname = document.getElementById("fname").value;
    const formcity = document.getElementById("fcity").value;
    
    const type = document.createElement('p'); //works
    const content = document.createTextNode(formname + " from " + formcity + " has RSVP'd.");
    type.appendChild(content);
    type.classList.add('paragraph');

    document.querySelector('.rsvp-participants').appendChild(type);

    //event.preventDefault();
}

//submitButton.addEventListener("click", addParticipant);
// Step 3: Add a click event listener to the submit RSVP button here





const toggleModal = () => {
  const formname = document.getElementById("fname").value;
  
 /*  const modal = document.getElementById("thanks-modal").value;
  const modalContent = document.getElementById("thanks-modal-content").value;
   */
  // TODO: Update modal display to flex
  

  // TODO: Update modal text to personalized message
  const type = document.createElement('p');
  const content = document.createTextNode("Thanks for RSVPing " + formname + "!");
  type.appendChild(content);
  type.classList.add('paragraph');

  document.querySelector('#modal-text').appendChild(type);
  /*modal.style.display = "flex";
  modal.setAttribute("display", "flex"); */

  console.log("function activatrs??");

  const modal = document.querySelector('.modal');
  modal.setAttribute("style", "display: flex");

  //modal.style.display = "flex";


  let intervalId = setInterval(animateImage, 500);
  // Set modal timeout to 5 seconds
  setTimeout(() => {
    modal.style.display = "none";
    clearInterval(intervalId);
  }, 5000)
    
}




// Step 1: We actually don't need to select the form button again -- we already did it in the RSVP code above.

// Step 2: Write the callback function
const validateForm = () => {

  let containsErrors = false;
  var rsvpInputs = document.getElementById("rsvp-form").elements;
  // TODO: Loop through all inputs
  // TODO: Inside loop, validate the value of each input
  // TODO: If no errors, call addParticipant() and clear fields

  for (let i=0; rsvpInputs.length > i; i++)
  {
    console.log(rsvpInputs[i].value + "rahh");
    const string = rsvpInputs[i].value
    if (string.length <= 2){
        containsErrors = true;
        rsvpInputs[i].setAttribute("class","error");
    }
    else{
        containsErrors = false;
        rsvpInputs[i].removeclass;
        //rsvpInputs[i].setAttribute("class","form-container");

    }
  }

  if (containsErrors == false)
  {
    addParticipant();
    toggleModal();
    

    for (let j=0; rsvpInputs.length > j; j++)
    {
        rsvpInputs[j].value = "";
    }
  }

}

// Step 3: Replace the form button's event listener with a new one that calls validateForm()
submitButton.addEventListener("click", validateForm);


// TODO: animation variables and animateImage() function
let rotateFactor = 0;
const modalImage = document.getElementById("modal-item");
const modalImg = document.querySelector('.modal-item');

const animateImage = () => {
  console.log("runs anim");
  if (rotateFactor = 0) {
    rotateFactor = -60;
    modalImage.style.transform = "rotate(-60deg)";
    modalImg.setAttribute("style", "transform: rotate(-60deg");
  }
  else{ 
    rotateFactor = 0;
    modalImage.style.transform = "rotate(0deg)";
    modalImg.setAttribute("style", "transform: rotate(0deg");
  }

  
}

