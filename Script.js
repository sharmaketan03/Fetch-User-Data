 
 
// handel this   button,error div and result div to show data
 const errorDiv = document.getElementById("FoundError");
      const resultDiv = document.getElementById("result");
      const button = document.getElementById("button");
       

        // this is an event listner button onclick
      button.addEventListener("click", async (e) => {
        e.preventDefault()
        
        const userId = document.getElementById("UserID").value.trim();

        //  clear all div inner text
        errorDiv.innerText = "";
        resultDiv.innerHTML = "";
       

    //    condition check negative values empty and other
        if (!userId || Number(userId) <= 0) {
          errorDiv.innerText = "Enter a valid & positive User ID!";
          return;
        }

        const url = `https://reqres.in/api/users/${userId}`;

        try {

            //  fetching data
          let res = await fetch(url, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "x-api-key": "reqres-free-v1"  
            }
          });   
          
          if (!res.ok) {
            errorDiv.innerText = "User not Found";
            return;
          }

          let result = await res.json();
          console.log(result);

        //    Userinfo
          if (result.data) {
            resultDiv.innerHTML = `
              <h3>${result.data.first_name} ${result.data.last_name}</h3>
              <p>${result.data.email}</p>
              <img src="${result.data.avatar}" width="100" height="100">
            `;
          } else {
            errorDiv.innerText = "No user found with this ID!";
          }

        } catch (error) {
          errorDiv.innerText = error.message;
        }
      });