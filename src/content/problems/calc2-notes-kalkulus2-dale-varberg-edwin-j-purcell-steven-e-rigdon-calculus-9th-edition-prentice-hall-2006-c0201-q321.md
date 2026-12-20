---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q321"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 3
question_label: "4.2 Exercise 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q321.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 3-6, calculate the Riemann sum $\sum_{i=1}^{n}f(\bar{x}_i)\,\Delta x_i$ for the given data.

$$f(x) = x - 1; \quad P: 3 < 3.75 < 4.25 < 5.5 < 6 < 7; \quad \bar{x}_1 = 3,\ \bar{x}_2 = 4,\ \bar{x}_3 = 4.75,\ \bar{x}_4 = 6,\ \bar{x}_5 = 6.5$$

## Hint

The widths are the differences of consecutive partition points.

## Solution

The widths are $0.75, 0.5, 1.25, 0.5, 1$, and $f(x) = x-1$ gives
$$f(3) = 2, \ f(4) = 3, \ f(4.75) = 3.75, \ f(6) = 5, \ f(6.5) = 5.5.$$
Hence
$$R_P = 2(0.75) + 3(0.5) + 3.75(1.25) + 5(0.5) + 5.5(1) = \boxed{\frac{251}{16} = 15.6875}.$$
