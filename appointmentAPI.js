import API from "./api";

export const createAppointment = (data) =>
API.post("/appointments", data);

export const getAppointments = () =>
API.get("/appointments");