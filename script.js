document.getElementById("bookingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const mobile = document.getElementById("mobile").value;
    const from = document.getElementById("fromDistrict").value;
    const to = document.getElementById("toDistrict").value;
     const pickup = document.getElementById("pickupLocation").value;
    const message =
        "YAZHINI TOURS & TRAVELS - NEW BOOKING\n\n" +
        "Customer Name: " + name + "\n" +
        "Mobile Number: " + mobile + "\n" +
        "From: " + from + "\n" +
        "To: " + to + "\n\n" +
        "Pickup Location:" + pickup;

    const whatsappURL =
        "https://wa.me/918124245055?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});