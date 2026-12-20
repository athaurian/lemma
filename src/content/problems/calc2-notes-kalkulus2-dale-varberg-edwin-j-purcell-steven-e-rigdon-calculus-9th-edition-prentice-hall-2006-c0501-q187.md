---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q187"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 41
question_label: "Sample Test 41"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q187.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 37-42, find the convergence set for the power series.

$$\sum_{n=0}^{\infty} \frac{(x-3)^n}{2^n+1}$$

## Hint

The radius is $2$. At both endpoints the terms do not tend to $0$.

## Solution

The coefficients are $a_n = \frac{1}{2^n+1}$. Then
$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{2^n+1}{2^{n+1}+1} \to \frac{1}{2},$$
so the radius of convergence is $R = 2$ and the series converges for $|x-3| < 2$, that is, $1 < x < 5$.

At $x = 5$: the term is $\frac{2^n}{2^n+1} \to 1 \ne 0$, so the series diverges.
At $x = 1$: the term is $\frac{(-2)^n}{2^n+1}$, whose absolute value tends to $1 \ne 0$, so the series diverges.

The convergence set is $(1, 5)$.
