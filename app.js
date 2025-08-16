function clicked(){
   
    const name = document.getElementById("name").value;
    const dob = document.getElementById("dob").value;
    const currentdate = new Date();
    const dobdate = new Date(dob);
    console.log(dobdate);
    console.log(dob);
    let diff = getDateDifference(dobdate, currentdate);

    const age_display=document.getElementById("age_display");
    const valid_or_not=document.getElementById("valid_or_not");
    age_display.innerText=`Your age is : ${diff.years} years, ${diff.months} months, ${diff.days} days`;
    if(diff.years > 18){
        valid_or_not.setAttribute('class','text-success');
        valid_or_not.innerText=`Congratulations! You are eligible to vote.`;
    }else{
        valid_or_not.setAttribute('class','text-failure');
        valid_or_not.innerText=`Sorry, You are not eligible to vote yet`;
    }
    
}

function getDateDifference(startDate, endDate) {
   console.log(startDate);
   console.log(endDate);
    let years = endDate.getFullYear() - startDate.getFullYear();
    let months = endDate.getMonth() - startDate.getMonth();
    let days = endDate.getDate() - startDate.getDate();

    // Adjust days
    if (days < 0) {
        months--; 
        // Get number of days in previous month of endDate
        let prevMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 0);
        days += prevMonth.getDate();
    }

    // Adjust months
    if (months < 0) {
        years--;
        months += 12;
    }

    return { years, months, days };
}