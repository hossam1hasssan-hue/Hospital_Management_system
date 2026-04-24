import React from "react";
import Hero from "../components/Hero";
import AppointmentForm from "../components/ِAppointmentsForm";

const Appointment = () => {
  return (
    <>
      <Hero
        title={"Schedule Your Appointment | Seif Gaber Medical Institute"}
        imageUrl={"/signin.png"}
      />
      <AppointmentForm/>
    </>
  );
};

export default Appointment;