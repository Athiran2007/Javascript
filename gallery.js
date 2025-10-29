/* Name this external file gallery.js */

function upDate(previewPic) {
    /* 
    In this function you should 
    1) change the url for the background image of the div with the id = "image" 
       to the source file of the preview image
    
    2) Change the text of the div with the id = "image" 
       to the alt text of the preview image 
    */

    // Get the div element with id="image"
    let imageDiv = document.getElementById("image");

    // Change the background image to the hovered thumbnail's source
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";

    // Change the text content to the alt text of the image
    imageDiv.innerHTML = previewPic.alt;
}

function unDo() {
    /* 
    In this function you should 
    1) Update the url for the background image of the div with the id = "image" 
       back to the original image. (check the CSS to know the original URL)
    
    2) Change the text of the div with the id = "image" 
       back to the original text.
    */

    // Get the div element with id="image"
    let imageDiv = document.getElementById("image");

    // Reset to the original background image (based on your CSS setup)
    imageDiv.style.backgroundImage = "url('')"; // or whatever default image URL is used in CSS

    // Reset the text to its original form
    imageDiv.innerHTML = "Hover over an image below to display here.";
}
