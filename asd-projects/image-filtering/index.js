



// This is a small program. There are only two sections. This first section is what runs
// as soon as the page loads.
$(document).ready(function () {
  render($("#display"), image);
  $("#apply").on("click", applyAndRender);
  $("#reset").on("click", resetAndRender);
  $("#red").on("click", applyAndRenderRed);
  $("#green").on("click", applyAndRenderGreen)
  $("#blue").on("click", applyAndRenderBlue)
  
});

/////////////////////////////////////////////////////////
//////// event handler functions are below here /////////
/////////////////////////////////////////////////////////

// this function resets the image to its original value; do not change this function
function resetAndRender() {
  reset();
  render($("#display"), image);
}

// this function applies the filters to the image and is where you should call
// all of your apply functions
function applyAndRender() {
  // Multiple TODOs: Call your apply function(s) here
applyFilterNoBackground(reddify);


  // do not change the below line of code
  render($("#display"), image);
}
function applyAndRenderRed(){
  applyFilterNoBackground(reddify)

  render($("#display"), image)
}
function applyAndRenderBlue(){
  applyFilterNoBackground(increaseBlue)

  render($("#display"), image)
}
function applyAndRenderGreen(){
  applyFilterNoBackground(increaseGreen)

  render($("#display"), image)
}



/////////////////////////////////////////////////////////
// "apply" and "filter" functions should go below here //
/////////////////////////////////////////////////////////

// TODO 1, 2, 3 & 5: Create the applyFilter function here
function applyFilter(filterFunction){
for(var row = 0; row < image.length; row++){
  for(var collumn = 0; collumn < image[row].length; collumn++){
    var pixel = image[row][collumn]
    var pixelarray = rgbStringToArray(pixel)
  
    //console.log(pixelarray)//
    //console.log(updatedPixel)//
    // MODIFY array here!!//
    filterFunction(pixelarray)
    var updatedPixel = rgbArrayToString(pixelarray)
    image[row][collumn] = updatedPixel
  }
}
}


// TODO 9 Create the applyFilterNoBackground function
function applyFilterNoBackground(filterFunction){
  var backgroundColor = image[0][0];
for(var row = 0; row < image.length; row++){
  for(var collumn = 0; collumn < image[row].length; collumn++){
    
    if(image[row][collumn] !== backgroundColor){
     image[row][collumn] = rgbStringToArray(image[row][collumn])
     filterFunction(image[row][collumn])
     image[row][collumn] = rgbArrayToString(image[row][collumn])
   } 
  }
 }
}
// TODO 6: Create the keepInBounds function
function keepInBounds(num){
  if (num < 0){
    return 0
  } else if (num > 255){
    return 255
  } else {
    return num
  }
}

// TODO 4: Create reddify filter function
function reddify(pixelarray){
pixelarray[0] = 255
}


// TODO 7 & 8: Create more filter functions
function decreaseBlue(pixelarray){
  pixelarray[2] -= 50
  return keepInBounds(pixelarray[2])
}
function increaseGreen(pixelarray){
  pixelarray[1] += 50
  return keepInBounds(pixelarray[1])
}
function increaseBlue(pixelarray){
  pixelarray[2] += 50
  return keepInBounds(pixelarray[2])
}
function decreaseGreen(pixelarray){
  pixelarray[1] -= 50
  return keepInBounds(pixelarray[1])
}
function decreaseRed(pixelarray){
  pixelarray[0] -= 50
  return keepInBounds(pixelarray[0])
}
// CHALLENGE code goes below here




