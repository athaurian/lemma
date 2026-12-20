---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q266"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 23
question_label: "Sample Test 23"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q266.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $\int_0^1 f(x)\,dx = 4$, $\int_0^2 f(x)\,dx = 2$, and $\int_0^2 g(x)\,dx = -3$, evaluate each integral.

(a) $\displaystyle\int_1^2 f(x)\,dx$

(b) $\displaystyle\int_1^0 f(x)\,dx$

(c) $\displaystyle\int_0^2 3f(u)\,du$

(d) $\displaystyle\int_0^2 [2g(x) - 3f(x)]\,dx$

(e) $\displaystyle\int_0^{-2} f(-x)\,dx$

## Hint

Use additivity and linearity of the integral. In (e), substitute $u = -x$.

## Solution

**(a)** $\int_1^2 f = \int_0^2 f - \int_0^1 f = 2 - 4 = -2$.

**(b)** $\int_1^0 f = -\int_0^1 f = -4$.

**(c)** $3\int_0^2 f(u)\,du = 3(2) = 6$.

**(d)** $2\int_0^2 g - 3\int_0^2 f = 2(-3) - 3(2) = -12$.

**(e)** With $u = -x$, $dx = -du$: $\int_0^{-2} f(-x)\,dx = \int_0^{2} f(u)(-du) = -\int_0^2 f(u)\,du = -2$.

The values are $\boxed{-2}$, $\boxed{-4}$, $\boxed{6}$, $\boxed{-12}$ and $\boxed{-2}$.
