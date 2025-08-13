const button = document.querySelector('#calculateButton');

button.addEventListener('click', calculate);

function calculate(e){
 e.preventDefault();

 const people = document.querySelector('#people').value;
 const rent =  Number(document.querySelector('#rent').value);
 const deposit = Number(document.querySelector('#deposit').value);
 const electricity = Number(document.querySelector('#electricity').value);
 const water = Number(document.querySelector('#water').value);
 const waste = Number(document.querySelector('#waste').value);
 const internet = Number(document.querySelector('#internet').value);
 const TV = Number(document.querySelector('#TV').value);
 const maintenance = Number(document.querySelector('#maintenance').value);
 const other = Number(document.querySelector('#other').value);


 if(rent === "" || deposit === "" || electricity === "" || water === "" || waste === "" || internet === "" || TV === "" || maintenance === "" || other === ""){
      Swal.fire({
            icon: 'error',
            title: 'Error!',
            text: 'Please enter your information',
            
          })
   return false;
 }
  
  if(people === "" || people < 1){
      Swal.fire({
            icon: 'error',
            title: 'Error!',
            text: 'Number of people should be more than 1',
            
          })
   return false;
 }
  
  if(isNaN(people)){
    Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Please enter numbers',
        
      })
   return false;
 }

if(isNaN(deposit)){
    Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Please enter numbers',
        
      })
   return false;
 }

if(isNaN(electricity )){
    Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Please enter numbers',
        
      })
   return false;
 }

if(isNaN(water)){
    Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Please enter numbers',
        
      })
   return false;
 }

if(isNaN(waste)){
    Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Please enter numbers',
        
      })
   return false;
 }

if(isNaN(internet)){
    Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Please enter numbers',
        
      })
   return false;
 }

if(isNaN(TV)){
    Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Please enter numbers',
        
      })
   return false;
 }


if(isNaN(maintenance)){
    Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Please enter numbers',
        
      })
   return false;
 }


if(isNaN(other)){
    Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Please enter numbers',
        
      })
   return false;
 }

//rental costs

let rentalPayments = (rent + deposit)/people;


//utility costs

let utilityPayments = (electricity + water + waste + internet + TV + maintenance + other)/people;

//total sum

let totalPayments = rentalPayments + utilityPayments;

rentalPayments = rentalPayments.toFixed(2);
utilityPayments = utilityPayments.toFixed(2);
totalPayments = totalPayments.toFixed(2);


document.querySelector('#rentalSum').textContent = rentalPayments;
document.querySelector('#utilitySum').textContent = utilityPayments;
document.querySelector('#totalSum').textContent = totalPayments;

}

//animation

gsap.from('.container', {
  x: -600,
  duration: 2,
  delay: 0.4,
  
})

gsap.from('p', {
  opacity: 0,
  duration: 2,
  stagger: 1,
  delay: 0.8
})