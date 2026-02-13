setInterval(() => {
    // Get the current date and time
    var currentDate = new Date();
  
    // Define an array of weekdays
    var weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  
    // Extract the individual components
    var dayOfWeek = weekdays[currentDate.getDay()];
    var day = currentDate.getDate();
    var month = currentDate.getMonth() + 1;
    var year = currentDate.getFullYear();
    var hours = currentDate.getHours();
    var minutes = currentDate.getMinutes();
    var seconds = currentDate.getSeconds();
  
    // Format the date and time
    var formattedDate = dayOfWeek + ", " + day + "/" + month + "/" + year;
    var formattedTime = hours + ":" + minutes + ":" + seconds;
  
 
  
    // Retrieve the element with the class name "time"
    var element = document.querySelector('.card-text');
  
    // Update the content of the element with the formatted time
    element.textContent =  formattedDate+" "+formattedTime ;
  
  }, 1000);
  