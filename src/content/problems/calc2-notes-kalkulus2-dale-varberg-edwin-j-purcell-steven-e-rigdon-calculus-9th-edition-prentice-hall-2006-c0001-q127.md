---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q127"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.2"
paper_slug: "varberg-calculus-9e-ps02"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q127.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Find the solution set of the given inequality.

$$\left|2+\frac{5}{x}\right| > 1$$

## Hint

Split into $2+\frac{5}{x} > 1$ or $2+\frac{5}{x} < -1$, then treat the sign of $x$ separately.

## Solution

First case: $\frac{5}{x} > -1$. For $x > 0$ this always holds, and for $x < 0$ it means $5 < -x$, that is $x < -5$. So $(-\infty,-5)\cup(0,\infty)$.

Second case: $\frac{5}{x} < -3$. This needs $x < 0$, and then $5 > -3x$, that is $x > -\frac{5}{3}$, giving $(-\frac{5}{3},0)$.

The solution set is $\boxed{(-\infty,-5)\cup(-\frac{5}{3},0)\cup(0,\infty)}$.
