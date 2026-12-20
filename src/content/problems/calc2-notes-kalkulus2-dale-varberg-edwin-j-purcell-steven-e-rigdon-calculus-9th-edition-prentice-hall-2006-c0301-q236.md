---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q236"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 6, Review and Preview Problems (Ch. 5 to Ch. 6)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-preview"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q236.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 333)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, evaluate the expressions at the given values.

$$\left(1+\frac{2}{n}\right)^{n/2}; \quad n = 1, 10, 100, 1000$$

## Hint

Put $u = \frac{2}{n}$, so the expression becomes $(1+u)^{1/u}$, then substitute each value of $n$.

## Solution

With $u = \frac{2}{n}$ the expression is $(1+u)^{1/u}$, and the given values $n = 1, 10, 100, 1000$ correspond to $u = 2, \frac{1}{5}, \frac{1}{50}, \frac{1}{500}$.

For $n = 1$: $3^{1/2} = \sqrt{3} \approx 1.73205081$.

For $n = 10$: $(1.2)^{5} = 2.48832$.

For $n = 100$: $(1.02)^{50} \approx 2.69158803$.

For $n = 1000$: $(1.002)^{500} \approx 2.71556852$.

The values approach $e \approx 2.71828183$ as $n \to \infty$.

$$\boxed{1.73205,\ 2.48832,\ 2.69159,\ 2.71557}$$
