---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q86"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.8 - Antiderivatives"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 47
question_label: "3.8 Exercise 47"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q86.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 212)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $\int f''(x)\,dx$ if $f(x) = x\sqrt{x^3 + 1}$.

## Hint

$\int f''(x)\,dx = f'(x) + C$; differentiate $f$ once.

## Solution

First compute $f'$:
$$f(x) = x(x^3+1)^{1/2} \quad\Longrightarrow\quad f'(x) = (x^3+1)^{1/2} + x\cdot\frac{3x^2}{2(x^3+1)^{1/2}} = \frac{2(x^3+1) + 3x^3}{2\sqrt{x^3+1}} = \frac{5x^3 + 2}{2\sqrt{x^3+1}}.$$
Therefore
$$\int f''(x)\,dx = f'(x) + C = \boxed{\frac{5x^3 + 2}{2\sqrt{x^3+1}} + C}.$$
