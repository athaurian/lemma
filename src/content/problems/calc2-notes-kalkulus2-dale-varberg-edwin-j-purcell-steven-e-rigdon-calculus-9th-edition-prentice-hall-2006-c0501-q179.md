---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q179"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 33
question_label: "Sample Test 33"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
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

$$\sum_{n=1}^{\infty}(-1)^n\frac{1}{3n-1}$$

## Hint

Test absolute convergence with $\sum \frac{1}{3n-1}$, then test the alternating series.

## Solution

First test for absolute convergence. Compare $\sum_{n=1}^{\infty}\frac{1}{3n-1}$ with the harmonic series:
$$\lim_{n \to \infty}\frac{\frac{1}{3n-1}}{\frac{1}{n}} = \lim_{n \to \infty}\frac{n}{3n-1} = \frac{1}{3} > 0.$$
Since the harmonic series diverges, $\sum_{n=1}^{\infty}\frac{1}{3n-1}$ diverges. So the series is not absolutely convergent.

Now apply the alternating series test with $b_n = \frac{1}{3n-1}$. We have $b_n > 0$, $b_{n+1} < b_n$ (the denominators increase), and $b_n \to 0$. Therefore the alternating series converges.

It converges, but not absolutely: the series is conditionally convergent.
