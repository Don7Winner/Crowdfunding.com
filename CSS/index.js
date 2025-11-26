$(document).ready(() => {
  $(".project-popup").hide();
  $(".body-cover").hide();
  $(".txn-cover").hide();
  $("hr").hide();
  $(".pledge-sub").hide();
  $("#project").click(() => {
    $(".project-popup").show();
    $(".body-cover").show();
  });
  $("#radio").click(() => {
    $("hr").show();
    $(".pledge-sub").show();
  });
  $("#close img").click(() => {
    location.reload();
    $(".project-popup").hide();
    $(".body-cover").hide();
  });
  $(".project-popup button, .project-container button").click(() => {
    $(".txn-msg").show();
    $(".txn-cover").show();
    $(".project-popup").hide();
    $(".body-cover").hide();
  });
  $(".submit").click(() => {
    $(".txn-msg").hide();
    $(".txn-cover").hide();
  });
});
