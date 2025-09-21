
$(document).ready(function(){
    toastr.options = {
      "closeButton": true,
      "progressBar": true,
      "positionClass": "toast-top-right",
      "timeOut": "2000"
    };

    // Fake AJAX Login
    $("#loginBtn").click(function () {
      let email = $("#email").val();
      let password = $("#password").val();

      if (email && password) {
        toastr.info("Checking credentials...");
        setTimeout(() => {
          toastr.success("Login successful ");
          window.location.href = "index.html";
        }, 1000);
      } else {
        toastr.error("Please enter email and password");
      }
    });

    // Open register modal
    $(".create-account").click(function(){
      $("#registerModal").fadeIn();
    });

    

// Close modal
    $(".close, #backToLoginBtn").click(function(){ 
      $("#registerModal").fadeOut(); 
      $("#newName, #newEmail, #newPassword").val(""); 
    }); 

    // Fake AJAX Register 
    $("#registerBtn").click(function () { 
      let name = $("#newName").val(); 
      let email = $("#newEmail").val(); 
      let password = $("#newPassword").val(); 

      if (name && email && password) { 
        toastr.info("Creating your account..."); 
        setTimeout(() => { 

          toastr.success("Account created successfully ✅"); 
          $("#registerModal").fadeOut(); 
          $("#newName, #newEmail, #newPassword").val(""); 
        }, 1000); 
      } else { 
        toastr.error("Please fill in all fields"); 
      } 
    }); 

    // Hide modal on load 
    $("#registerModal").hide(); 
  });
