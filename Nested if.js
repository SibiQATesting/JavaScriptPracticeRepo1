// Create these variables: 

// Requirements:
// 1. First, check whether the customer's age is 18 or above.
// 2. If the age is valid, check whether the annual income is ₹3,00,000 or above.
// 3. If both conditions are satisfied, print "Customer Eligible for Policy".
// 4. If age is below 18, print "Age Criteria Not Met".
// 5. If age is valid but income is below ₹3,00,000, print "Income Criteria Not Met".


let age = 18;
let annualIncome = 600;

if(age>=18){
    if(annualIncome >=30000){
        console.log("Customer is eligible for policy");
 
    }
    else { 
        console.log("Income Criteria Not Met")

    }     
  
}
else { 
        console.log("Age Criteria Not Met ")

    }  