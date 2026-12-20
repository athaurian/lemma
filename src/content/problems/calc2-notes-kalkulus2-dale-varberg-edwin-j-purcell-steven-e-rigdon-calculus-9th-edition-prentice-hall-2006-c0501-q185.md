---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q185"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 39
question_label: "Sample Test 39"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q185.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 37-42, find the convergence set for the power series.

$$\sum_{n=0}^{\infty} \frac{(-1)^n(x-4)^n}{n+1}$$

## Hint

This is a power series in $x-4$ with radius $1$. Test the endpoints $x = 3$ and $x = 5$.

## Solution

Let $u = x - 4$. The series is $\sum_{n=0}^{\infty}\frac{(-1)^n u^n}{n+1}$, with coefficients $\frac{(-1)^n}{n+1}$. Since
$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{n+1}{n+2} \to 1,$$
the radius is $1$, so the series converges for $|x-4| < 1$, that is, $3 < x < 5$.

At $x = 5$ ($u = 1$): $\sum_{n=0}^{\infty}\frac{(-1)^n}{n+1}$ converges by the alternating series test.
At $x = 3$ ($u = -1$): $\sum_{n=0}^{\infty}\frac{1}{n+1}$ is the harmonic series and diverges.

The convergence set is $(3, 5]$.
