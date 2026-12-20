---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q158"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps119"
question_number: 21
question_label: "11.9 Exercise 21"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q158.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 621 / book p. 612)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-30, make the required change in the given equation.

21. $2x^2+2y^2-4z^2 = 0$ to spherical coordinates

## Hint

Factor $\rho^2$ and use $\sin^2\phi = \tan^2\phi\cos^2\phi$.

## Solution

Substituting $x^2+y^2 = \rho^2\sin^2\phi$ and $z^2 = \rho^2\cos^2\phi$,

$$2\rho^2\sin^2\phi - 4\rho^2\cos^2\phi = 0 \implies \tan^2\phi = 2 \implies \phi = \arctan\sqrt{2}$$

for the nappe around the positive $z$-axis (the opposite nappe corresponds to $\phi = \pi-\arctan\sqrt{2}$). Equivalently, the equation is $\rho^2(2\sin^2\phi-4\cos^2\phi) = 0$ with $\tan^2\phi = 2$.
