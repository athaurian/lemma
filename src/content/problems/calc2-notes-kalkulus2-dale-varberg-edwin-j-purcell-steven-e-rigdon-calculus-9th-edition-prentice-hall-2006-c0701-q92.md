---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q92"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 18
question_label: "13.6 Exercise 18"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q92.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Figure 8 shows the Engineering Building at Southern Illinois University Edwardsville. The spiral staircase, visible in the middle of the photo, is in the shape of a right circular cylinder with diameter 36 feet. The roof is slanted at a 45-degree angle. What is the surface area of the roof?

## Hint

The slanted plane cuts the cylinder of radius $18$ at $45^\circ$, so the roof is an ellipse with semi-axes $18$ and $18\sec 45^\circ$.

## Solution

The roof is the ellipse in which the plane meets the cylinder of radius $R=18$. A plane making an angle of $45^\circ$ with the horizontal cuts the vertical cylinder in an ellipse whose semi-minor axis is $R$ and whose semi-major axis is $R\sec 45^\circ = R\sqrt{2}$. Its area is $$A = \pi R\cdot R\sqrt{2} = \pi(18)(18\sqrt{2}) = \boxed{324\sqrt{2}\pi \approx 1440\ \text{ft}^2}$$ Equivalently, the horizontal projection is the circle of area $\pi R^2$ and $A = \pi R^2\sec 45^\circ$.
