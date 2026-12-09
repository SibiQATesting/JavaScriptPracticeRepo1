// Scenario: Employee Experience Classification
// Requirements:
// - Experience greater than or equal to 8 → "Senior Tester"
// - Experience greater than or equal to 5 → "QA Engineer"
// - Experience greater than or equal to 2 → "Junior Tester"
// - Otherwise → "Fresher"

let Experience = 5;

if(Experience>=8){
    console.log("Senior Tester");
}
else if (Experience>=5){
    console.log("QA Engineer");
}
else if(Experience>=2){
    console.log("Junior Tester");
}
else{
    console.log("Fresher");
}