const calculateAge = ()=>{
    const input = document.getElementById('dateInput').value;
    const output = document.getElementById("output");

    if(!input){
        output.textContent = "Please select your birthdate.";
        return
    }

    const birthDate = new Date(input);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if(days<0){
      months--
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if(months <0){
        years--;
        months+=12
    }

    output.innerHTML =  `🎉 You are <strong>${years}</strong> years, <strong>${months}</strong> months, and <strong>${days}</strong> days old.`;
}

