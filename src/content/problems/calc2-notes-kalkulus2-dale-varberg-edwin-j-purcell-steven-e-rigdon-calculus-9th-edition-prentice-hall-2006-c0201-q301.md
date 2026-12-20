---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q301"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 49
question_label: "4.1 Exercise 49"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q301.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 232)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 49-52, sketch the graph of the given function over the interval $[a, b]$; then divide $[a, b]$ into $n$ equal subintervals. Finally, calculate the area of the corresponding circumscribed polygon.

$$f(x) = x + 1; \quad a = -1, \ b = 2, \ n = 3$$

## Hint

$f$ is increasing, so the circumscribed polygon uses right endpoints.

## Solution

$\Delta x = \frac{2 - (-1)}{3} = 1$ and $f$ is increasing, so the circumscribed polygon has height $f(x_k)$ on the $k$-th subinterval:
$$A \approx \sum_{k=1}^{3} f(-1 + k)\cdot 1 = f(0) + f(1) + f(2) = 1 + 2 + 3 = \boxed{6}.$$
