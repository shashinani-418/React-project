document.addEventListener('DOMContentLoaded', function () {
  var accountIcon = document.getElementById('accountIcon');
  var modal = document.getElementById('signInModal');
  if (accountIcon && modal) {
    accountIcon.addEventListener('click', function (e) {
      e.preventDefault();
      var bsModal = new bootstrap.Modal(modal);
      bsModal.show();
    });
  }
});