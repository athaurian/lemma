---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q609"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 47
question_label: "7.7 Sample Test Problem 47"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q609.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
references:
  - kind: problem
    label: "Problem 46"
    id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q608"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If the region given in Problem 46 is rotated about the $y$-axis, find the volume of the solid.

## Hint

Use cylindrical shells.

## Solution

Using shells,

$$V = 2\pi\int_0^3 \frac{x\,dx}{x^2+5x+6} = 2\pi\int_0^3\left(\frac{3}{x+3}-\frac{2}{x+2}\right)dx,$$

since $\frac{x}{(x+2)(x+3)} = \frac{3}{x+3}-\frac{2}{x+2}$. Hence

$$V = 2\pi\Big[3\ln(x+3)-2\ln(x+2)\Big]_0^3 = 2\pi\left(3\ln 2-2\ln\frac52\right) = \boxed{2\pi\left(5\ln 2-2\ln 5\right)}$$
