---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q136"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 30
question_label: "4.5 Exercise 30"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q136.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use a graphing calculator to plot the graph of the integrand in Problems 29-32. Then estimate the integral as suggested in the margin note accompanying Theorem B.

$$\int_0^2\left[3+\sin(x^2)\right]dx$$

## Hint

Plot $3+\sin(x^2)$ and estimate the area; there is no elementary antiderivative.

## Solution

The integrand oscillates between $2$ and $4$, and on $[0,2]$ the humps of $\sin(x^2)$ nearly cancel. Estimating the area from the plot gives about $6.8$.

More precisely, $\int_0^2 3\,dx = 6$ and the numerical value of $\int_0^2\sin(x^2)\,dx$ is about $0.8048$ (a Fresnel-type integral, evaluated numerically). Thus
$$\int_0^2\left[3+\sin(x^2)\right]dx\approx \boxed{6.8048}.$$
