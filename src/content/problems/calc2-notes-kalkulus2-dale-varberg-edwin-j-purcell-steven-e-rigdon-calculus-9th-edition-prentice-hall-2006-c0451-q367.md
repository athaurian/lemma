---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q367"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 44
question_label: "9.4 Exercise 44"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

44. Let $p(n)$ and $q(n)$ be polynomials in $n$ with nonnegative coefficients. Give simple conditions that determine the convergence or divergence of $\displaystyle\sum_{n=1}^{\infty} \frac{p(n)}{q(n)}$.

## Hint

Only the degrees matter: the quotient behaves like $n^{\deg p - \deg q}$.

## Solution

Let $d = \deg p$ and $e = \deg q$, with leading coefficients $c$ and $d'$. Then

$$\frac{p(n)}{q(n)} \sim \frac{c}{d'}\,n^{d-e} \qquad (n \to \infty).$$

Since all coefficients are nonnegative, $q(n) > 0$ for $n \ge 1$ (the leading term dominates) and the terms are positive. Taking $b_n = \frac{1}{n^{e-d}}$, the Limit Comparison Test gives

$$\lim_{n \to \infty} \frac{p(n)/q(n)}{1/n^{e-d}} = \frac{c}{d'} \in (0,\infty).$$

Therefore:

- If $e \ge d + 2$, that is $\deg q \ge \deg p + 2$, the series **converges** (a $p$-series with $p = e-d > 1$).
- If $e \le d + 1$, that is $\deg q \le \deg p + 1$, the series **diverges** (a $p$-series with $p = e-d \le 1$).
