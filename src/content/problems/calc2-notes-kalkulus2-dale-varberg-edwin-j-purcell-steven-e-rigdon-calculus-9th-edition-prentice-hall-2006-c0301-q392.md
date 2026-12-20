---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q392"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q392.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 37-44, find each integral.

$\int (x+3)e^{x^2+6x}\,dx$

## Hint

Substitute $u = x^2 + 6x$ and notice that $du = 2(x+3)\,dx$.

## Solution

Let $u = x^2 + 6x$. Then $du = (2x + 6)\,dx = 2(x+3)\,dx$, so $(x+3)\,dx = \frac{1}{2}du$ and
$$\int (x+3)e^{x^2+6x}\,dx = \frac{1}{2}\int e^u\,du = \frac{1}{2}e^{x^2+6x} + C.$$

$$\boxed{\frac{1}{2}e^{x^2+6x} + C}$$

