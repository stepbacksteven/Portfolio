(()=>{"use strict";
const $=id=>document.getElementById(id);
const form=$("accountForm"),submit=$("joinMarketBtn"),switcher=$("signInBtn");
const username=$("accountUsername"),password=$("accountPassword"),email=$("accountEmail");
const status=$("accountStatus"),title=$("accountTitle"),description=$("accountDescription");
const usernameLabel=$("accountUsernameLabel"),passwordLabel=$("accountPasswordLabel"),forgot=$("forgotPasswordBtn");
const header=$("accountHeader"),headerName=$("accountHeaderName"),logout=$("logoutBtn");
const config=window.MARKETSIM_BACKEND_CONFIG||{};
const client=window.marketSimSupabase||(window.supabase?.createClient&&config.supabaseUrl&&config.publishableKey
 ?window.supabase.createClient(config.supabaseUrl,config.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})
 :null);
let mode="signup";
function showMessage(message){status.textContent=message;}
function setMode(next){
 mode=next;
 const signingIn=mode==="signin",resetting=mode==="reset",normalSignup=mode==="signup";
 title.textContent=resetting?"Choose a new password":signingIn?"Sign in to MarketSim":"Create your account";
 description.textContent=resetting?"Enter a new password for your MarketSim account.":signingIn?"Use the email and password linked to your MarketSim account.":"Choose your username, password, and email address.";
 username.classList.toggle("hidden",!normalSignup);
 usernameLabel.classList.toggle("hidden",!normalSignup);
 username.required=normalSignup;
 email.classList.toggle("hidden",resetting);
 $("accountEmailLabel").classList.toggle("hidden",resetting);
 passwordLabel.textContent=resetting?"NEW PASSWORD":"PASSWORD";
 password.required=true;email.required=!resetting;
 password.autocomplete=signingIn?"current-password":"new-password";
 submit.textContent=resetting?"Update password":signingIn?"Sign in":"Create account";
 submit.disabled=false;
 switcher.classList.toggle("hidden",resetting);
 if(forgot)forgot.classList.toggle("hidden",!signingIn);
 switcher.textContent=signingIn?"Need an account? Sign up":"Already have an account? Sign in";
 const toggle=$("togglePasswordBtn");
 if(toggle){toggle.innerHTML="<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 3l18 18M10.6 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.1 3.8M6.2 6.2C3.5 8.1 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8\"/><path d=\"M9.9 9.9a3 3 0 0 0 4.2 4.2\"/></svg>";toggle.setAttribute("aria-label","Show password");toggle.title="Show password";toggle.setAttribute("aria-pressed","false");password.type="password";}
 showMessage(resetting?"Enter your new password.":signingIn?"Enter the email and password linked to your account.":"Your username must be unique across MarketSim.");
}
function setSignedIn(name){
 if(!header||!headerName)return;
 headerName.textContent=name?"SIGNED IN AS "+name:"SIGNED IN";
 header.classList.remove("hidden");
}
async function loadSignedInState(){
 if(!client)return;
 try{
  const {data,error}=await client.auth.getSession();
  if(error||!data.session?.user)return;
  const user=data.session.user;
  let name=user.user_metadata?.marketsim_username||"";
  if(!name){
   const {data:profile}=await client.from("player_profiles").select("username").eq("user_id",user.id).maybeSingle();
   name=profile?.username||"";
  }
  setSignedIn(name||user.email||"");
 }catch(error){}
}
async function handleSubmit(event){
 event.preventDefault();
 if(!client){showMessage("The account service is not available. Reload the page and try again.");return;}
 const currentMode=mode;
 const userName=username.value.trim(),userEmail=email.value.trim(),userPassword=password.value;
 if(currentMode==="reset"){
   if(userPassword.length<8){showMessage("Your new password must contain at least 8 characters.");password.focus();return;}
   submit.disabled=true;submit.textContent="Updating password...";
   try{
    const {error}=await client.auth.updateUser({password:userPassword});
    if(error)throw error;
    password.value="";
    setMode("signin");
    showMessage("Your password has been updated. Sign in with your new password.");
   }catch(error){showMessage(error?.message||"Could not update your password. Request a new reset email and try again.");}
   finally{submit.disabled=false;}
   return;
  }
  if(currentMode==="signup"&&!/^[A-Za-z0-9_]{3,16}$/.test(userName)){
  showMessage("Enter a username with 3 to 16 letters, numbers, or underscores.");username.focus();return;
 }
 if(userPassword.length<8){showMessage("Your password must contain at least 8 characters.");password.focus();return;}
 if(!userEmail){showMessage("Enter your email address.");email.focus();return;}
 submit.disabled=true;
 submit.textContent=currentMode==="signup"?"Creating account...":"Signing in...";
 showMessage(currentMode==="signup"?"Creating your account...":"Checking your login...");
 try{
  if(currentMode==="signup"){
   const {data,error}=await client.auth.signUp({email:userEmail,password:userPassword,options:{
    emailRedirectTo:window.location.origin+window.location.pathname,
    data:{marketsim_username:userName}
   }});
   if(error){showMessage(error.message);return;}
   if(data.session){
    showMessage("Account created. Opening your MarketSim portfolio...");
    window.location.reload();
    return;
   }
   setMode("signin");
   email.value=userEmail;
   password.value="";
   showMessage("Your account has been created. Check your email and click the confirmation link. MarketSim will sign you in after confirmation. You can also sign in here once your email is verified.");
  }else{
   const {data,error}=await client.auth.signInWithPassword({email:userEmail,password:userPassword});
   if(error){
    const code=error.code||"";
    const message=code==="invalid_credentials"?"Email or password is incorrect. Check both and try again.":code==="email_not_confirmed"?"Confirm your email address before signing in.":error.message;
    showMessage(message);
    return;
   }
   if(!data.session){showMessage("Sign-in did not return a session. Try again.");return;}
   showMessage("Signed in. Loading your portfolio...");
   window.location.reload();
   return;
  }
 }catch(error){
  showMessage((currentMode==="signup"?"Signup":"Sign-in")+" failed: "+(error?.message||"Connection error. Please try again."));
 }finally{
  submit.disabled=false;
  if(mode==="signup")submit.textContent="Create account";
  else submit.textContent="Sign in";
 }
}
async function sendPasswordReset(){
 if(!client){showMessage("The account service is not available. Reload the page and try again.");return;}
 const userEmail=email.value.trim();
 if(!userEmail){showMessage("Enter your account email above, then select Forgot password.");email.focus();return;}
 forgot.disabled=true;forgot.textContent="Sending reset email...";
 try{
  const {error}=await client.auth.resetPasswordForEmail(userEmail,{redirectTo:window.location.origin+window.location.pathname});
  if(error)throw error;
  showMessage("If an account exists for that email, a password reset link has been sent. Check your inbox and spam folder.");
 }catch(error){showMessage(error?.message||"Could not send the reset email. Please try again.");}
 finally{forgot.disabled=false;forgot.textContent="Forgot password?";}
}
async function handleLogout(){
 if(!client)return;
 logout.disabled=true;logout.textContent="Logging out...";
 try{
  const {error}=await client.auth.signOut({scope:"local"});
  if(error)throw error;
  window.location.reload();
 }catch(error){
  logout.disabled=false;logout.textContent="Log out";
  showMessage("Could not log out: "+(error?.message||"Please try again."));
 }
}
const passwordToggle=$("togglePasswordBtn");
if(passwordToggle)passwordToggle.addEventListener("click",()=>{
 const showing=password.type==="password";
 password.type=showing?"text":"password";
 passwordToggle.innerHTML=showing?"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 3l18 18M10.6 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.1 3.8M6.2 6.2C3.5 8.1 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8\"/><path d=\"M9.9 9.9a3 3 0 0 0 4.2 4.2\"/></svg>";
 passwordToggle.setAttribute("aria-label",showing?"Hide password":"Show password");
 passwordToggle.title=showing?"Hide password":"Show password";
 passwordToggle.setAttribute("aria-pressed",String(showing));
});
if(forgot)forgot.addEventListener("click",sendPasswordReset);
form.addEventListener("submit",handleSubmit);
client?.auth.onAuthStateChange((event)=>{
 if(event==="PASSWORD_RECOVERY"){
  setMode("reset");
  showMessage("Reset link verified. Choose a new password below.");
 }
});
switcher.addEventListener("click",()=>setMode(mode==="signup"?"signin":"signup"));
logout.addEventListener("click",handleLogout);
setMode("signup");
loadSignedInState();
})();