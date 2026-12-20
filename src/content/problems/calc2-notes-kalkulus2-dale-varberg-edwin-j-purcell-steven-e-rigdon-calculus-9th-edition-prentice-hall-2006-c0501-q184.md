---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q184"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 38
question_label: "Sample Test 38"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q184.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 37-42, find the convergence set for the power series.

$$\sum_{n=0}^{\infty} \frac{(-2)^{n+1}x^n}{2n+3}$$

## Hint

The radius is $\frac{1}{2}$. At $x = \frac{1}{2}$ the series is alternating, at $x = -\frac{1}{2}$ it behaves like the harmonic series.

## Solution

The coefficients are $a_n = \frac{(-2)^{n+1}}{2n+3}$. Then
$$\left|\frac{a_{n+1}}{a_n}\right| = 2\cdot\frac{2n+3}{2n+5} \to 2,$$
so the radius of convergence is $R = \frac{1}{2}$.

At $x = \frac{1}{2}$:
$$\sum_{n=0}^{\infty}\frac{(-2)^{n+1}}{2n+3}\left(\frac{1}{2}\right)^n = \sum_{n=0}^{\infty}\frac{(-1)^{n+1}2}{2n+3},$$
which converges by the alternating series test.

At $x = -\frac{1}{2}$:
$$\sum_{n=0}^{\infty}\frac{(-2)^{n+1}}{2n+3}\left(-\frac{1}{2}\right)^n = \sum_{n=0}^{\infty}\frac{2}{2n+3},$$
which diverges by comparison with the harmonic series.

The convergence set is $\left(-\frac{1}{2}, \frac{1}{2}\right]$.
