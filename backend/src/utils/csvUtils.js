// csvUtils.js
const { Parser } = require("json2csv");

const exportRegistrationsToCSV = (registrations) => {
  const fields = [
    { label: "Ticket ID", value: "ticketId" },
    { label: "Participant Name", value: "participant.name" },
    { label: "Participant Email", value: "participant.email" },
    { label: "Event Name", value: "event.title" },
    { label: "Event Date", value: "event.date" },
    { label: "Registration Date", value: "registrationDate" },
    { label: "Registration Status", value: "status" },
    { label: "Attendance Status", value: "attendanceStatus" },
    { label: "Check-In Time", value: "checkInTime" },
  ];

  const parser = new Parser({ fields });
  return parser.parse(registrations);
};

module.exports = { exportRegistrationsToCSV };
