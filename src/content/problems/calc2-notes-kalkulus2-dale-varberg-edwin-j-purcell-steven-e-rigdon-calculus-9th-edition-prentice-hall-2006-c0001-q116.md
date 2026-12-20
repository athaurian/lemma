---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q116"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.2"
paper_slug: "varberg-calculus-9e-ps02"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q116.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Solve for $x$, expressing your answer in interval notation.

(a) $(x+1)(x^{2}+2x-7) \geq x^{2}-1$

(b) $x^{4}-2x^{2} \geq 8$

(c) $(x^{2}+1)^{2}-7(x^{2}+1)+10 < 0$

## Hint

For (a) expand and factor, for (b) set $u = x^{2}$, for (c) set $u = x^{2}+1$.

## Solution

(a) Expanding: $x^{3}+2x^{2}-7x+x^{2}+2x-7 \geq x^{2}-1$, so $x^{3}+2x^{2}-5x-6 \geq 0$, that is $(x-2)(x+1)(x+3) \geq 0$. A sign chart gives $\boxed{[-3,-1]\cup[2,\infty)}$.

(b) With $u = x^{2}$: $u^{2}-2u-8 \geq 0$, so $(u-4)(u+2) \geq 0$. Since $u = x^{2} \geq 0$, we need $u \geq 4$, that is $|x| \geq 2$: $\boxed{(-\infty,-2]\cup[2,\infty)}$.

(c) With $u = x^{2}+1 \geq 1$: $(u-5)(u-2) < 0$, so $2 < u < 5$, that is $1 < x^{2} < 4$. Thus $1 < |x| < 2$: $\boxed{(-2,-1)\cup(1,2)}$.
