---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q182"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 36
question_label: "Sample Test 36"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 33-36, state whether the given series is absolutely convergent, conditionally convergent, or divergent.

$$\sum_{n=2}^{\infty}\frac{(-1)^n \sqrt[n]{n}}{\ln n}$$

## Hint

Check the size of the terms first, then use the alternating series test. Compare with $\sum \frac{1}{\ln n}$ for absolute convergence.

## Solution

Let $b_n = \frac{\sqrt[n]{n}}{\ln n} = \frac{n^{1/n}}{\ln n}$. Since $n^{1/n} \to 1$ and $\ln n \to \infty$, we have $b_n \to 0$.

For $n \ge 3$, the sequence $n^{1/n}$ is decreasing (the function $x^{1/x}$ decreases for $x > e$) and $\frac{1}{\ln n}$ is decreasing and positive. The product of two positive decreasing sequences is decreasing, so $b_{n+1} < b_n$ for $n \ge 3$. By the alternating series test, the series converges.

It does not converge absolutely: since $n^{1/n} \ge 1$,
$$\frac{n^{1/n}}{\ln n} \ge \frac{1}{\ln n} \ge \frac{1}{n},$$
and the harmonic series diverges. Hence the given series is conditionally convergent.
