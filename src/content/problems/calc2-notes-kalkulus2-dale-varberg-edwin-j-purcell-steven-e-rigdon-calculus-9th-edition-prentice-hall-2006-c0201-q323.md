---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q323"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 5
question_label: "4.2 Exercise 5"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q323.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 3-6, calculate the Riemann sum $\sum_{i=1}^{n}f(\bar{x}_i)\,\Delta x_i$ for the given data.

$$f(x) = \frac{x^2}{2} + x; \quad [-2, 2] \text{ is divided into eight equal subintervals}, \bar{x}_i \text{ the midpoint.}$$

## Hint

With 8 subintervals, $\Delta x = 0.5$ and the midpoints are $-1.75, -1.25, \ldots, 1.75$.

## Solution

$\Delta x = 0.5$ and the midpoints are $\pm 0.25, \pm 0.75, \pm 1.25, \pm 1.75$. Since $x$ is odd, the terms with $x$ cancel in pairs, and
$$R_P = 0.5\sum_{m}\left(\frac{m^2}{2} + m\right) = 0.5\cdot\frac12\cdot 10.5 = \boxed{\frac{21}{8} = 2.625},$$
where $\sum m^2 = 2(0.0625 + 0.5625 + 1.5625 + 3.0625) = 10.5$.
