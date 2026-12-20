---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q137"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 31
question_label: "4.5 Exercise 31"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q137.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use a graphing calculator to plot the graph of the integrand in Problems 29-32. Then estimate the integral as suggested in the margin note accompanying Theorem B.

$$\int_{-1}^1\frac{2}{1+x^2}\,dx$$

## Hint

The graph is symmetric, and $\int 2/(1+x^2)\,dx = 2\arctan x$.

## Solution

The plot of $2/(1+x^2)$ is a symmetric arch of height $2$. Estimating the area under it on $[-1,1]$ gives about $3.1$.

Exactly,
$$\int_{-1}^1\frac{2}{1+x^2}\,dx = 2\left[\arctan x\right]_{-1}^1 = 2\left(\frac{\pi}{4}+\frac{\pi}{4}\right) = \boxed{\pi\approx 3.1416}.$$
