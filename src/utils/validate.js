export const isFromValidate=(email,password)=>{
   const isEmailValidate=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
   const isPasswordValidate=/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/.test(password);
//   const isFirstNameValid=/^[a-zA-Z]+(?:[\\s-'][a-zA-Z]+)*$/.test(firstName);
//   const isLastNameValid=/^[a-zA-Z]+$/.test(lastName)
   if(!isEmailValidate)return "Email is not valid";
   if(!isPasswordValidate) return "Password is not valid";
   //  if(!isFirstNameValid) return "FirstName is not valid";
   //    if(!isLastNameValid) return "LastName is not valid";
   return null;


}