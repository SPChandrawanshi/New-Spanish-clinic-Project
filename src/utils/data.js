
export const dashboardMetrics = {
    billed: "RD$ 4,500,250",
    collected: "RD$ 3,200,100",
    receivable: "RD$ 1,300,150",
    overdue: "RD$ 450,000",
    payable: "RD$ 890,000"
};

export const recentInvoices = [
    { id: "INV-1023", patient: "Maria Rodriguez", ars: "Humano", amount: "RD$ 2,500", status: "Paid", date: "2023-10-25" },
    { id: "INV-1024", patient: "Jose Perez", ars: "Senasa", amount: "RD$ 1,800", status: "Pending", date: "2023-10-25" },
    { id: "INV-1025", patient: "Ana Gomez", ars: "Mapfre", amount: "RD$ 4,200", status: "Overdue", date: "2023-10-24" },
    { id: "INV-1026", patient: "Luis Martinez", ars: "Universal", amount: "RD$ 3,100", status: "Paid", date: "2023-10-24" },
    { id: "INV-1027", patient: "Carlos Sanchez", ars: "Humano", amount: "RD$ 1,500", status: "Cancelled", date: "2023-10-23" },
];

export const doctors = [
    { id: 1, name: "Dr. Roberto Ramirez", specialty: "Cardiology", patients: 12, income: "RD$ 45,000" },
    { id: 2, name: "Dra. Laura Diaz", specialty: "Pediatrics", patients: 28, income: "RD$ 32,500" },
    { id: 3, name: "Dr. Pedro Mendez", specialty: "Dermatology", patients: 15, income: "RD$ 55,200" },
];

export const financialCalendar = [
    { id: 1, title: "Utility Payment", date: "2023-10-30", type: "Payable", amount: "RD$ 15,000" },
    { id: 2, title: "Insurance Payout", date: "2023-11-05", type: "Receivable", amount: "RD$ 125,000" },
    { id: 3, title: "Staff Payroll", date: "2023-11-15", type: "Payable", amount: "RD$ 450,000" },
];
