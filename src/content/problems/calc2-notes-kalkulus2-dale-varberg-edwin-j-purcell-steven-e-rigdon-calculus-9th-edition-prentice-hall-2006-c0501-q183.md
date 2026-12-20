---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q183"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 37
question_label: "Sample Test 37"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q183.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 37-42, find the convergence set for the power series.

$$\sum_{n=0}^{\infty} \frac{x^n}{n^3 + 1}$$

## Hint

Find the radius with the ratio test, then test $x = 1$ and $x = -1$ separately.

## Solution

For the coefficients $a_n = \frac{1}{n^3+1}$,
$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{n^3+1}{(n+1)^3+1} \to 1,$$
so the radius of convergence is $1$ and the series converges for $|x| < 1$.

At $x = 1$: $\sum_{n=0}^{\infty}\frac{1}{n^3+1}$ converges by comparison with $\sum \frac{1}{n^3}$.
At $x = -1$: $\sum_{n=0}^{\infty}\frac{(-1)^n}{n^3+1}$ converges absolutely by the same comparison.

The convergence set is $[-1, 1]$.
