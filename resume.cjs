const PDF = require("pdfkit"),
  d = new PDF({ size: "A4", margin: 55 });
d.pipe(require("fs").createWriteStream("public/resume.pdf"));
function line(text, size = 12, bold = false, color = "#222222") {
  d.font(bold ? "Helvetica-Bold" : "Helvetica")
    .fontSize(size)
    .fillColor(color)
    .text(text, { lineGap: 4 })
    .moveDown(0.42);
}
line("Muhammed Munavvir C", 30, true);
line(
  "AI Engineer   /   Agentic AI   /   Machine Learning",
  15,
  true,
  "#2563eb",
);
line("Kerala, India   ·   +91 8089172437   ·   muhammedmunavvir22@gmail.com");
line("github.com/muhammedmunavvir22   ·   linkedin.com/in/muhammed-munavvir-c");
d.moveDown();
line("Profile", 18, true);
line(
  "I explore artificial intelligence, machine learning and intelligent automation to build practical solutions for real-world challenges.",
);
d.moveDown();
line("Selected projects", 18, true);
line("Cryptocurrency Price Prediction", 14, true);
line(
  "Exploring machine learning forecasts using historical cryptocurrency market data and technical indicators.",
);
line("Uber Ride Cancellation Prediction", 14, true);
line(
  "Comparing Logistic Regression, Random Forest and XGBoost to predict ride cancellations from historical Uber bookings.",
);
d.moveDown();
line("Education", 18, true);
line("B.Tech — Artificial Intelligence and Data Science");
d.end();
