// The Frist Q
// var user_name = window.prompt("What ia your name?");
// var age =window.prompt("What is your age?");
// console.log("Helo "+user_name+"!"+" you are "+(Number(age))+" years old and you were born around "+(2026-Number(age)));
// ======================================================================
// var amount = window.prompt("Enter Your amount...");
// var amount_USD = amount*47.22;
// var amount_EUR =amount*54.35;
// var amount_GBP= amount*61.95;
// console.log(Number(amount)+" EGP"+"="+"$ "+amount_USD+" USD"+","+" € "+amount_EUR+" EUR"+","+" £ "+amount_GBP+"GBP");
// ====================================================================
//  var string_number = window.prompt("Enter Your Number...");
//  var number= Number(string_number)
//  if(string_number===null||Number.isNaN(number)||string_number===""){
// console.log("Whrit any number")
//  }else if(number==0){
// console.log(number+"is zero")
//  }else if(number%2==0){
// console.log(number+"is even Number")
//  }else {
//     console.log(number+"Is odd number")
//  }
// ===================================================================
// var string_number= window.prompt("Wriht number between 0:23 ...");
// var number = Number(string_number);
// if(string_number===null | Number.isNaN(number)||string_number===""||number<0 || number>=24){
// console.log("Wriht any number between 0:23 ....")
// }else if(number<= 11){
// console.log("Good Morning!")
// }else if(number>11&&number<=17){
//     console.log("Good Afternoon!")
// }else if(number>17 && number<=23){
//     console.log("Good Evining")
// }
// ===================================================================
// var string_Score_1 = window.prompt("Enter Your Frist Score....");
// var Score_1 = Number(string_Score_1);
// var String_Score_2 = window.prompt("Enter your second score....");
// var Score_2 =Number(String_Score_2);
// var String_Score_3 = window.prompt("Enter your therd score....");
// var Score_3 = Number(String_Score_3);
// var avg =((Score_1 + Score_2 + Score_3)/3);
// if(avg>=50){
// console.log("Pass")
// }else if(avg<50){
//     console.log("Fail")
// }else{
//     console.log("Eroor")
// }
// ==========================================================================
// var string_number_1 = window.prompt("Enter The First Number....");
// var frist_number = Number(string_number_1);
// var string_number_2 = window.prompt("Enter your second number");
// var second_number = Number(string_number_2);
// var operator = window.prompt("Enter the operetor....");
// if(string_number_1==null || string_number_1==""||string_number_2==null ||string_number_2==""|| operator=== null || operator=== ""||
//     Number.isNaN(frist_number)||Number.isNaN(second_number)||
//     operator !== "+" && operator !== "-" && operator !== "*" && operator !== "/")
// {
//     console.log("Erorr")
// }else if(operator==="+"){
//     console.log(frist_number+second_number)
// }else if(operator==="-"){
//     console.log(frist_number-second_number)
// }else if(operator==="*"){
//     console.log(frist_number*second_number)
// }else if(operator==="/" && second_number!==0){
//     console.log(frist_number/second_number)
// }else if(operator==="/" && second_number == 0){
//     console.log("Can not devition by 0")
// }
// ==========================================================================
// var string_number = window.prompt("Enter your number....") ;
// var number = Number(string_number);
// if(string_number==null || string_number=="" || Number.isNaN(number)){
// console.log("Erorr")
// }else{
// for (var index = 0; index <= 10; index++) {
//    console.log(number * index);
// }}
// ============================================================================
// for (let index=2; index<=10; index+=2) {
// console.log(index);  
// }
// ==============================================================================
// var string_number = window.prompt("Enter Your Number");
// var number = Number(string_number);
// var n = number;
// if(string_number==null||string_number==""||Number.isNaN(number)){
// console.log("Error")
// }else{
//     for (index = 1; index<n; index++) {
//         number*=index
//     }
//     console.log(number);
// }
// ================================================================================
// var number ;
// Flag while loop 
// number = 0 ;
// var flag = true ;
// while (flag) {
//     ++number
//     if(number*number > 50){
//       flag = false ;
//     }
// }
// console.log(number);
// =================================================================================
// var string_x = window.prompt("Enter yor first number...");
// var x = Number(string_x);
// var string_y = window.prompt("Enter Your Second Number...");
// var y = Number(string_y);
// x = x+y  ;
// y = x-y ;
// x =  x - y;
// console.log(x);
// console.log(y);
// =============================================================================
// var string_age = window.prompt("Enter your age....");
// var age = Number(string_age);
// var is_ticket = window.prompt("Has a ticket ? Enter true or false....");
// if(string_age == ""| string_age==null || Number.isNaN(age) || (is_ticket!=="true" && is_ticket !== "false") ){
//     console.log("Error")
// }else if(age>=18 || is_ticket == "true" ){
//     console.log("Access granted: true");
// }else{
//     console.log("Access granted: false");
// }
// ==================================================================================
// var string_number_1=window.prompt("Enter the first number...");
// var string_number_2=window.prompt("Enter the second number...");
// var string_number_3=window.prompt("Enter the therd number...");
// var frist_number =Number(string_number_1);
// var second_number =Number(string_number_2);
// var therd_number =Number(string_number_3);
// if(string_number_1==null||string_number_1==""||Number.isNaN(frist_number)||
//     string_number_2==null||string_number_2==""||Number.isNaN(second_number)||
//     string_number_3==null||string_number_3==""||Number.isNaN(therd_number)
// ){
// console.log("Error")
// }else if(frist_number>= second_number){
//     if(frist_number>=therd_number){
//         console.log("Largest number is: "+frist_number)
//     }else{
//         console.log("Largest number is: "+therd_number)
//     }
// }else if(second_number>=frist_number){
//     if(second_number>=therd_number){
//         console.log("Largest number is: "+second_number)
//     }else{
//         console.log("Largest number is: "+therd_number)
//     }
// }else if(therd_number>=frist_number){
//     if(therd_number>=second_number){
//         console.log("Largest number is: "+therd_number)
//     }else{
//         console.log("Largest number is: "+second_number)
//     }
// }
// =====================================================================================
// var string_hours= window.prompt("Enter your hours");
// var  hours = Number(string_hours);
// var string_rate=window.prompt("Enter your rate");
// var rate = Number(string_rate);
// var regular = hours*rate
// var Overtime;
// var total ;
// if(string_hours==null||string_hours==""||Number.isNaN(hours)||
// string_rate==null||string_rate==""||Number,isNaN(rate)){
//     console.log("Error")
// }else if (hours> 40 && rate>=0){
//    rate= rate*1.5
//    Overtime=(hours-40)*rate 
//    total =regular+Overtime
//     console.log("Regular: " + regular+","+"Overtime: "+ Overtime+" "+"Total : "+total)
// }else if(hours<40 &&hours>=0 && rate>=0){
//     Overtime=0;
//     total = regular+Overtime;
//     console.log("Regular: " + regular+","+"Overtime: "+ Overtime+" "+"Total : "+total)
// }else{
//     console.log("Error")
// }
// =========================================================================================
// function calcBMI( weight , height){
//     var string_weight = window.prompt("Enter Your Weight with KG");
//     var weight = Number(string_weight);
//     var string_height = window.prompt("Enter your height with M");
//     var height = Number(string_height);
//     var BMI = weight/(height*height);
//     return  BMI ;
// }
// var BMI_reselte = calcBMI();
// console.log("BMI = "+ BMI_reselte)
// if(Number.isNaN(BMI_reselte)){
//     console.log("Error");
// }else if(BMI_reselte<18.5){
//     console.log("Under weight");
// }else if(BMI_reselte>18.5 && BMI_reselte<=24.9){
// console.log("Normal Weight")
// }else if(BMI_reselte>=25 && BMI_reselte<=29.9){
//     console.log("overweight")
// }else if(BMI_reselte>=30){
//     console.log("opese!")
// }
// ==============================================================================================================
// function shopping_cart_total(){
//     var string_amount = window.prompt("Enter your amount");
//     var amount = Number(string_amount);
//     var tax=(amount *(10/100));
//     var discount ;
//     var Total ;
//     if(string_amount==""||string_amount==null || Number.isNaN(amount)){
//        return "Error"
//     }else if(amount>100){
//        discount = amount*(5/100);
//        total= amount-discount ;
//        return  "Subtotal: " + amount +" Tax: "+ tax + " Discount: "+ discount+" Final: "+Total
//     }else if(amount<100){
//         discount = 0 ;
//         Total = amount ;
//         return "Subtotal: " + amount +" Tax: "+ tax + " Discount: "+ discount+" Final: "+Total
//     }
    
// }
// var shopping_cart_total_resalte = shopping_cart_total();
// console.log(shopping_cart_total_resalte);
// ====================================================================================================================
// function ATM(){
//     var currentBalance = 500 ;
//     var string_amount ;
//     var amount = Number(string_amount);
//     var string_operetions =  window.prompt("Choose your operetion 1 , 2 or 3");
//     var operetions = Number(string_operetions);
//    if(string_operetions==null||string_operetions==""||Number.isNaN(operetions) || operetions !==1&&operetions!==2&&operetions!==3){
//      return "Error"
//    }else if(operetions===1){
//      return "Your balance is: " + currentBalance
//    }else if(operetions===2){
//       string_amount= window.prompt("Enter your amount...")
//      amount=Number(string_amount)
//       currentBalance-=amount
//      return "Withdrew "+ amount+" New balance: "+ currentBalance
//    }else if(operetions===3){
//      string_amount= window.prompt("Enter your amount...")
//      amount=Number(string_amount)
//      currentBalance+=amount
//     return "Deposite "+ amount+" New balance: "+ currentBalance
//    }
// }
//  var ATM_resalte=ATM();
//    console.log(ATM_resalte)
//    =========================================================================================
// for (let i=1; i <=100; i++) {
//     if(i%3==0){
//         console.log("FIZZ")
//     } else if(i%5==0){
//         console.log("BIZZ")
//     }else{
//         console.log(i)
//     }
// }
// ================================================================================================
// var string_n = window.prompt("Enter the number of rows...");
// var n = Number(string_n)
// var all_line="";
// for(i=1 ; i<= n ; i++){
// var line ="";
//     for(j=1; j<=i;j++ ){
//        line += "*"
//     }
//     console.log(line)
// }
// ================================================================================================
//  var string_number = window.prompt("Enter your Number....");
//  var sum = 0 ;
// for(i=0 ; i<= (string_number.length-1);i++){
//      sum+= Number(string_number[i]) ;
// }
// console.log(sum);