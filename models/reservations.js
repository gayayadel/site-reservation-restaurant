const mongoose = require("mongoose");

const ReservationSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    date: Date,
    guests: Number
});

const Reservation = mongoose.model("Reservation", ReservationSchema);
module.exports = Reservation;
