---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q147"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 41
question_label: "4.5 Exercise 41"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q147.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-44, use symmetry to help you evaluate the given integral.

$$\int_{-1}^{1}(1+x+x^2+x^3)\,dx$$

## Hint

The odd terms $x$ and $x^3$ drop; the even terms double.

## Solution

On $[-1,1]$ the odd terms integrate to zero, so
$$\int_{-1}^{1}(1+x+x^2+x^3)\,dx = \int_{-1}^{1}(1+x^2)\,dx = 2\int_0^1(1+x^2)\,dx = 2\left(1+\frac13\right) = \boxed{\frac83}.$$
