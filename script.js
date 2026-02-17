/* ================================
   NAAC MASTER DATA (FROM EXCEL)
================================ */

const naacData = {

  "Criterion 1 – Curriculum": {
    "1.1 Outcome-based curriculum": {
      description: "POs, PSOs and PEOs of all programmes",
      documents: "POs, PSOs and PEOs of all programmes"
    },
    "1.2 Stakeholder Participation": {
      description: "Participation of stakeholders in curriculum development",
      documents: "Feedback from stakeholders, BOS minutes"
    },
    "1.3 Curriculum Flexibility": {
      description: "Flexibility in curriculum structure and delivery",
      documents: "Curriculum framework, syllabus copies"
    },
    "1.4 Practical and Industry Focus": {
      description: "Industry-oriented and practical exposure in curriculum",
      documents: "Industry MoUs, internship records"
    },
    "1.5 Skill Orientation": {
      description: "Skill-based courses and value-added programmes",
      documents: "Course details, certification records"
    },
    "1.6 Indian Knowledge System": {
      description: "Integration of Indian Knowledge System in curriculum",
      documents: "Course syllabus, activity reports"
    },
    "1.7 Online and Blended Learning": {
      description: "Use of online and blended learning methods",
      documents: "LMS reports, online course records"
    },
    "1.8 Curriculum Revision": {
      description: "Periodic curriculum revision process",
      documents: "BOS minutes, revised syllabi"
    }
  },

  "Criterion 2 – Teaching–Learning": {
    "2.1 Faculty-Student Ratio": {
      description: "Adequate faculty strength as per student intake",
      documents: "Faculty list, student enrollment data"
    },
    "2.2 Faculty Quality": {
      description: "Qualified and competent faculty members",
      documents: "Faculty qualification certificates"
    },
    "2.3 Faculty Development": {
      description: "Faculty participation in FDPs and training",
      documents: "FDP certificates, participation reports"
    }
  },

  "Criterion 3 – Infrastructure & Learning Resources": {
    "3.1 Physical Infrastructure": {
      description: "Adequate physical infrastructure and facilities",
      documents: "Infrastructure details, photographs"
    },
    "3.2 Learning Resources": {
      description: "Library and learning resource facilities",
      documents: "Library records, e-resources list"
    },
    "3.3 Research Resources": {
      description: "Facilities for research and innovation",
      documents: "Research lab details, equipment list"
    },
    "3.4 IT Infrastructure": {
      description: "IT infrastructure and computing facilities",
      documents: "IT infrastructure reports"
    },
    "3.5 Divyangjan-friendly Facilities": {
      description: "Facilities for Divyangjan",
      documents: "Photographs, accessibility reports"
    },
    "3.6 Innovation Resources": {
      description: "Support for innovation and startups",
      documents: "Innovation cell reports, IIC records"
    }
  },

  "Criterion 4 – Financial Management": {
    "4.1 Ratio of Capital Income Vs Capital Expenditure": {
      description: "Capital income and expenditure analysis",
      documents: "Audited financial statements"
    },
    "4.2 Ratio of Revenue Income Vs Revenue Expenditure": {
      description: "Revenue income and expenditure analysis",
      documents: "Audited financial statements"
    },
    "4.3 Sustainability": {
      description: "Financial sustainability measures",
      documents: "Budget allocation reports"
    },
    "4.4 Financial Controls and Risk Management": {
      description: "Internal financial control systems",
      documents: "Audit reports, policy documents"
    }
  },

  "Criterion 5 – Teaching–Learning Process": {
    "5.1 Pedagogical Approaches": {
      description: "Innovative teaching-learning methods",
      documents: "Lesson plans, activity reports"
    },
    "5.2 Learning Management System": {
      description: "Use of LMS for teaching-learning",
      documents: "LMS usage reports"
    },
    "5.3 Industry–Academia Linkage": {
      description: "Industry interaction and collaboration",
      documents: "MoUs, guest lecture records"
    },
    "5.4 Assessment Components": {
      description: "Continuous internal evaluation methods",
      documents: "Assessment policies, exam records"
    },
    "5.5 Catering to Learning Diversity": {
      description: "Support for diverse learner needs",
      documents: "Mentoring records, remedial class reports"
    },
    "5.6 Academic Grievances Redressal": {
      description: "Mechanism for grievance redressal",
      documents: "Grievance committee records"
    },
    "5.7 Adherence to Academic Calendar": {
      description: "Strict adherence to academic calendar",
      documents: "Academic calendar, compliance reports"
    }
  },

  "Criterion 6 – Student Development & Activities": {
    "6.1 Domain-related Clubs and Activities": {
      description: "Academic clubs and domain activities",
      documents: "Club activity reports"
    },
    "6.2 Cultural Clubs, Activities and Festivals": {
      description: "Cultural and co-curricular activities",
      documents: "Event reports, photographs"
    },
    "6.3 Mental Well-being Clubs and Activities": {
      description: "Mental health and well-being initiatives",
      documents: "Counselling records, activity reports"
    },
    "6.4 Value Education": {
      description: "Value education initiatives",
      documents: "Programme reports"
    },
    "6.5 Sports Clubs/Teams and Activities": {
      description: "Sports and physical activities",
      documents: "Sports records, participation details"
    },
    "6.6 (1) Community Focused Activities": {
      description: "Community engagement activities",
      documents: "Outreach reports"
    },
    "6.6 (2) Hygiene related activities, medical camps, blood donation camps, promoting village sports, educating rural students etc.": {
      description: "Health and hygiene outreach programmes",
      documents: "Camp reports, photographs"
    }
  },

  "Criterion 7 – Governance, Leadership & Management": {
    "7.1 Institutional Development Plan": {
      description: "Strategic institutional planning",
      documents: "IDP document"
    },
    "7.2 Effective Leadership": {
      description: "Leadership and governance structure",
      documents: "Organogram, policy documents"
    },
    "7.3 Quality Assurance System": {
      description: "Internal Quality Assurance mechanisms",
      documents: "IQAC minutes, AQAR"
    },
    "7.4 Statutory Compliance and public disclosure": {
      description: "Statutory compliance and disclosures",
      documents: "Compliance reports"
    },
    "7.5 Student & Employee Welfare": {
      description: "Welfare measures for stakeholders",
      documents: "Welfare scheme records"
    },
    "7.6 Efforts for Employability": {
      description: "Initiatives for student employability",
      documents: "Placement records"
    },
    "7.7 Grievance handling": {
      description: "Grievance handling mechanism",
      documents: "Grievance redressal records"
    },
    "7.8 e-governance": {
      description: "Implementation of e-governance",
      documents: "ERP usage reports"
    },
    "7.9 National and International Collaborations": {
      description: "Collaborative activities",
      documents: "MoUs, collaboration records"
    },
    "7.10 Faculty Retention": {
      description: "Faculty retention strategies",
      documents: "HR records"
    },
    "7.x": {
      description: "Additional governance initiatives",
      documents: "Supporting documents"
    }
  },

  "Criterion 8 – Student Outcomes": {
    "8.1 Student Enrollment": {
      description: "Student enrollment trends",
      documents: "Enrollment statistics"
    },
    "8.2 Graduate Progression": {
      description: "Progression to higher education or employment",
      documents: "Alumni and placement records"
    },
    "8.3 Awards / Prizes / Recognitions in Curricular and Extended Curricular Areas": {
      description: "Student achievements and recognitions",
      documents: "Award certificates"
    },
    "8.4 Learning Experience (Student / Alumni)": {
      description: "Feedback on learning experience",
      documents: "Survey reports"
    }
  },

  "Criterion 9 – Research & Innovation": {
    "9.1 External Research Grants": {
      description: "Research grants received",
      documents: "Grant sanction letters"
    },
    "9.2 Research Publications": {
      description: "Publications in reputed journals",
      documents: "Publication list"
    },
    "9.3 Research Quality": {
      description: "Quality of research output",
      documents: "Citation reports"
    },
    "9.4 PhDs Awarded": {
      description: "Number of PhDs awarded",
      documents: "PhD award list"
    },
    "9.5 Research Fellowships": {
      description: "Research fellowships received",
      documents: "Fellowship award letters"
    },
    "9.6 Intellectual Property": {
      description: "IPR and patents",
      documents: "Patent certificates"
    },
    "9.7 Consultancy and Training": {
      description: "Consultancy and training services",
      documents: "Consultancy reports"
    }
  },

  "Criterion 10 – Institutional Values & Sustainability": {
    "10.1 Community Activities": {
      description: "Community engagement activities",
      documents: "Activity reports"
    },
    "10.2 Water Conservation and Waste Management": {
      description: "Water and waste management practices",
      documents: "Audit reports"
    },
    "10.3 Progressing towards Net Zero": {
      description: "Steps towards net-zero campus",
      documents: "Energy audit reports"
    },
    "10.4 Green Audits and Initiatives": {
      description: "Green audit and sustainability initiatives",
      documents: "Green audit reports"
    }
  }
};

/* ================================
   TEACHER MASTER LIST
================================ */

const teacherList = [
  "Dr. A",
  "Dr. B",
  "Dr. C",
  "Prof. D",
  "Prof. E",
  "Mr. F",
  "Ms. G"
];

/* ================================
   DROPDOWN BINDING
================================ */

const criteriaEl = document.getElementById("criteria");
const metricEl = document.getElementById("metric");
const descriptionEl = document.getElementById("description");
const documentsEl = document.getElementById("documents");
const teacherEl = document.getElementById("teacher");

// Init dropdowns
criteriaEl.innerHTML = "<option value=''>Select Criteria</option>";
metricEl.innerHTML = "<option value=''>Select Metric</option>";
descriptionEl.innerHTML = "<option value=''>Select Description</option>";
documentsEl.innerHTML = "<option value=''>Select Documents</option>";
teacherEl.innerHTML = "<option value=''>Select Teacher</option>";

// Populate Criteria
Object.keys(naacData).forEach(c => {
  criteriaEl.add(new Option(c, c));
});

// Populate Teachers
teacherList.forEach(t => {
  teacherEl.add(new Option(t, t));
});

// Criteria → Metric
criteriaEl.addEventListener("change", () => {
  metricEl.innerHTML = "<option value=''>Select Metric</option>";
  descriptionEl.innerHTML = "<option value=''>Select Description</option>";
  documentsEl.innerHTML = "<option value=''>Select Documents</option>";

  if (naacData[criteriaEl.value]) {
    Object.keys(naacData[criteriaEl.value]).forEach(m => {
      metricEl.add(new Option(m, m));
    });
  }
});

// Metric → Description + Documents
metricEl.addEventListener("change", () => {
  descriptionEl.innerHTML = "<option value=''>Select Description</option>";
  documentsEl.innerHTML = "<option value=''>Select Documents</option>";

  const data = naacData[criteriaEl.value]?.[metricEl.value];
  if (data) {
    descriptionEl.add(new Option(data.description, data.description));
    documentsEl.add(new Option(data.documents, data.documents));
  }
});
