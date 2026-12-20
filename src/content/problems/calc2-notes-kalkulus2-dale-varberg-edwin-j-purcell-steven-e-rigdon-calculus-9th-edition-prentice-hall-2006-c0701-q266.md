---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q266"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Review Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 22
question_label: "Chapter 14 Review Preview Problem 22"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q266.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 739)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the integrals in Problems 17-22.

$$\int_0^{2\pi}\int_0^{\pi}\int_1^2 \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$$

## Hint

Integrate in $\rho$, then $\phi$, then $\theta$.

## Solution

$$\int_0^{2\pi}\int_0^{\pi}\int_1^2 \rho^2\sin\phi\,d\rho\,d\phi\,d\theta = 2\pi\cdot\int_0^{\pi}\sin\phi\,d\phi\cdot\left[\frac{\rho^3}{3}\right]_1^2 = 2\pi\cdot 2\cdot\frac{7}{3} = \frac{28\pi}{3}.$$
