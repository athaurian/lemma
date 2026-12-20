---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q97"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 69
question_label: "4.4 Exercise 69"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q97.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 252)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 69-72, first recognize the given limit as a definite integral and then evaluate that integral by the Second Fundamental Theorem of Calculus.

$$\lim_{n \to \infty} \sum_{i=1}^n \left(\frac{3i}{n}\right)^2 \frac{3}{n}$$

## Hint

This is the right Riemann sum for $\int_0^3 x^2\,dx$ with $\Delta x = 3/n$ and $x_i = 3i/n$.

## Solution

With $\Delta x = \frac3n$ and sample points $x_i = \frac{3i}{n} = 0 + i\Delta x$ on $[0,3]$,
$$\sum_{i=1}^n \left(\frac{3i}{n}\right)^2 \frac{3}{n} = \sum_{i=1}^n x_i^2\,\Delta x \longrightarrow \int_0^3 x^2\,dx.$$
By the Second Fundamental Theorem,
$$\int_0^3 x^2\,dx = \left[\frac{x^3}{3}\right]_0^3 = \boxed{9}.$$
