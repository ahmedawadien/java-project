
function validData(){
   var user = document.getElementById("user").value ;
   var email = document.getElementById("email").value ;
   var pass = document.getElementById("pass").value ;
   var confirm = document.getElementById("confirm").value ;
   var result = document.getElementById("result");
   
   document.getElementById("result").style.padding = " 8px";

     if ( user== "" && email== "" && pass== "" && confirm== "" ){
        result.innerHTML = "Enter Data";
        return false;
     }else if (user.length < 5 || user.length > 15){
      result.innerHTML = "Enter 5-15 character in username";
      return false;
     }else if (email.indexOf("@") ==-1 || email.indexOf(".com") ==-1){
      result.innerHTML = "enter valid email";
      return false;
     }else if (pass.length < 12){
      result.innerHTML = "enter 12 character at least in password";
      return false;
     }else if (pass != confirm){
      result.innerHTML = "please match password";
      return false;
     }
}