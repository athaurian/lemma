---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q161"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.2"
paper_slug: "varberg-calculus-9e-ps02"
question_number: 78
question_label: "78"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q161.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

The radius of a sphere is measured to be about $10$ inches. Determine a tolerance $\delta$ in this measurement that will ensure an error of less than $0.01$ square inch in the calculated value of the surface area of the sphere.

## Hint

$S = 4\pi r^{2}$, so an error $\Delta r$ changes the area by about $8\pi r\,\Delta r$ with $r = 10$.

## Solution

With $S = 4\pi r^{2}$, the change in area is approximately $dS = 8\pi r\,dr = 80\pi\,\delta$ at $r = 10$. We need $80\pi\,\delta < 0.01$, so
$$\delta < \frac{0.01}{80\pi} \approx \boxed{4.0 \times 10^{-5}\ \text{inch}}.$$
