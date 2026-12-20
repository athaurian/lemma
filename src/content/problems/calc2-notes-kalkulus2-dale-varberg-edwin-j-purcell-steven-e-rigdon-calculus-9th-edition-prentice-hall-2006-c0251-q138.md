---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q138"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 32
question_label: "4.5 Exercise 32"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q138.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use a graphing calculator to plot the graph of the integrand in Problems 29-32. Then estimate the integral as suggested in the margin note accompanying Theorem B.

$$\int_{10}^{20}\left(1+\frac{1}{x}\right)^5 dx$$

## Hint

The integrand is close to $1$ with a small positive bump; expand $(1+1/x)^5$ for an exact evaluation.

## Solution

On $[10,20]$ the integrand is about $1.6$ at $x=10$ and falls to about $1.28$ at $x=20$, so the plotted area is roughly $15\times1.4\approx 14$.

Expanding $(1+\frac1x)^5 = 1+\frac5x+\frac{10}{x^2}+\frac{10}{x^3}+\frac{5}{x^4}+\frac{1}{x^5}$ and integrating termwise,
$$\left[x+5\ln x-\frac{10}{x}-\frac{5}{x^2}-\frac{5}{3x^3}-\frac{1}{4x^4}\right]_{10}^{20}\approx \boxed{14.0047}.$$
