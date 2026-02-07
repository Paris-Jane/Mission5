$(function () {
    $("#calculate").on("click", function (e) {
        e.preventDefault();

        const rate = parseFloat($("#costPerHour").val());
        const hours = parseFloat($("#hoursNeeded").val());

        $("#errorMessage").hide();
        $("#hoursNeeded").removeClass("is-invalid");

        if (isNaN(hours) || hours <= 0) {
            $("#errorMessage").show();
            $("#hoursNeeded").addClass("is-invalid");
            return;
        }

        const total = hours * rate;

        $("#totalCost").text("$" + total.toFixed(2));
        $("#resultSection").show();
    });
});
