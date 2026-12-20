---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q268"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 25
question_label: "Sample Test 25"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q268.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $f(x) = f(-x)$, $f(x) \le 0$, $g(-x) = -g(x)$, $\int_0^2 f(x)\,dx = -4$, and $\int_0^2 g(x)\,dx = 5$. Evaluate each integral.

(a) $\displaystyle\int_{-2}^2 f(x)\,dx$

(b) $\displaystyle\int_{-2}^2 |f(x)|\,dx$

(c) $\displaystyle\int_{-2}^2 g(x)\,dx$

(d) $\displaystyle\int_{-2}^2 [f(x) + f(-x)]\,dx$

(e) $\displaystyle\int_0^2 [2g(x) + 3f(x)]\,dx$

(f) $\displaystyle\int_{-2}^0 g(x)\,dx$

## Hint

In parts (a) and (b), first sketch a graph. Use that $f$ is even and nonpositive while $g$ is odd.

## Solution

Because $f$ is even, $\int_{-2}^2 f = 2\int_0^2 f$. Because $g$ is odd, $\int_{-2}^2 g = 0$ and $\int_{-2}^0 g = -\int_0^2 g$.

**(a)** $2(-4) = -8$.

**(b)** Since $f \le 0$, $|f| = -f$, so $\int_{-2}^2 |f| = -\int_{-2}^2 f = 8$.

**(c)** $0$, since $g$ is odd.

**(d)** $f(x) + f(-x) = 2f(x)$, so the integral is $2(-8) = -16$.

**(e)** $2(5) + 3(-4) = -2$.

**(f)** $-\int_0^2 g = -5$.

The values are $\boxed{-8}$, $\boxed{8}$, $\boxed{0}$, $\boxed{-16}$, $\boxed{-2}$ and $\boxed{-5}$.
