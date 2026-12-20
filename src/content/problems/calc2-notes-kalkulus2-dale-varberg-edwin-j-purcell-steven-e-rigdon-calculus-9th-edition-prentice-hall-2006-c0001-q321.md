---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q321"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q321.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
rubric_files: []
has_diagram: false
---

## Problem

Which of the following functions satisfies $f(x + y) = f(x) + f(y)$ for all real numbers $x$ and $y$?

(a) $f(t) = 2t$
(b) $f(t) = t^{2}$
(c) $f(t) = 2t + 1$
(d) $f(t) = -3t$

## Hint

Test each candidate by computing both $f(x + y)$ and $f(x) + f(y)$ and comparing.

## Solution

- (a) $f(x + y) = 2(x + y) = 2x + 2y = f(x) + f(y)$: satisfies.
- (b) $f(x + y) = (x + y)^{2} = x^{2} + 2xy + y^{2}$, which differs from $f(x) + f(y) = x^{2} + y^{2}$ whenever $2xy \neq 0$: fails.
- (c) $f(x + y) = 2(x + y) + 1 = 2x + 2y + 1$, while $f(x) + f(y) = 2x + 2y + 2$: fails.
- (d) $f(x + y) = -3(x + y) = -3x - 3y = f(x) + f(y)$: satisfies.

So the functions in (a) and (d) satisfy the equation.
