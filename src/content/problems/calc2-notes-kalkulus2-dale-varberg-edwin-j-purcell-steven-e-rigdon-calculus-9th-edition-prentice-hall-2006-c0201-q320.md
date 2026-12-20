---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q320"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 2
question_label: "4.2 Exercise 2"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q320.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1 and 2, calculate the Riemann sum suggested by each figure.

The figure shows $y = f(x) = x^2 - 4x + 3$ on the partition $0 < 0.7 < 1.7 < 2.7 < 4$ with sample points $\bar{x}_1 = 0.5$, $\bar{x}_2 = 1.5$, $\bar{x}_3 = 2$, $\bar{x}_4 = 3.5$.

## Hint

$R_P = \sum f(\bar x_i)\Delta x_i$; read the subinterval widths from the partition.

## Solution

The widths are $0.7, 1, 1, 1.3$, and $f(x) = x^2 - 4x + 3$:
$$f(0.5) = 1.25, \quad f(1.5) = -0.75, \quad f(2) = -1, \quad f(3.5) = 1.25.$$
Hence
$$R_P = 1.25(0.7) - 0.75(1) - 1(1) + 1.25(1.3) = 0.875 - 0.75 - 1 + 1.625 = \boxed{\frac34 = 0.75}.$$
