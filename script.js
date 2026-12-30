function login()
{
  var username = document.getelementbyid("username").value;
  var password = document.getelementbyid("password").value;

  if(username === "" || password === "")
  {
    alert("Please fill the username and password..!");
    
  }else{
    
    alert("login success welcome" + username);
  }
}
