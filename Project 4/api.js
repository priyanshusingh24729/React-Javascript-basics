document.addEventListener('DOMContentLoaded' ,function(){
   const cityinput = document.getElementById("city-input")
   const getweatherbtn = document.getElementById("get-weather-btn")
   const weatherinfo = document.getElementById("weather-info")
   const cityname = document.getElementById("city-name")
   const temperaturedisplay = document.getElementById("temperature")
   const descriptiondisplay = document.getElementById("description")
   const errormesssage = document.getElementById(
      "error-message")

      const API_Key = "a966058050cfb3cc8bc272c8c7e69e9c"

      getweatherbtn.addEventListener('click', async function(){
         const city = cityinput.value.trim();
         if (!city) return

         //it may throw an error
         //server/database is always in another continent

         try {
           const weatherdata = await fetchweatherdata(city)
           displayweatherdata(weatherdata);
         } catch (error) {
            showError()
         }








      })

     async function fetchweatherdata(city){
         //gets the data
         const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_Key}&units=metric`

         const response = await fetch(url);
         console.log(typeof response)
         console.log("Response:", response)

         if (!response.ok){
            throw new Error("city not found")
         }
       const data =  await response.json()
       return data

      }

      function displayweatherdata(data){
         //display the data
         const {name ,main ,weather} =data
         cityname.textContent = name;
         temperaturedisplay.textContent =`Temperature : ${main.temp}`
         descriptiondisplay.textContent =`Weather: ${
            weather[0].description
         }`
         weatherinfo.classList.remove('hidden')
         errormesssage.classList.add('hidden')

      }

      function showError (){
         weatherinfo.classList.add('hidden')
         errormesssage.classList.remove('hidden')
      }


})