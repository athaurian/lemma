---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q144"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 38
question_label: "4.5 Exercise 38"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q144.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-44, use symmetry to help you evaluate the given integral.

$$\int_{-\sqrt[3]{\pi}}^{\sqrt[3]{\pi}}x^2\cos(x^3)\,dx$$

## Hint

$x^2$ is even and $\cos(x^3)$ is even, so the integrand is even; or substitute $u = x^3$.

## Solution

The integrand is even ($x^2$ even, $\cos(x^3)$ even), so
$$\int_{-\sqrt[3]\pi}^{\sqrt[3]\pi}x^2\cos(x^3)\,dx = 2\int_0^{\sqrt[3]\pi}x^2\cos(x^3)\,dx.$$
With $u = x^3$, $du = 3x^2\,dx$:
$$= \frac23\int_0^{\pi}\cos u\,du = \frac23\left[\sin u\right]_0^{\pi} = \boxed{0}.$$
