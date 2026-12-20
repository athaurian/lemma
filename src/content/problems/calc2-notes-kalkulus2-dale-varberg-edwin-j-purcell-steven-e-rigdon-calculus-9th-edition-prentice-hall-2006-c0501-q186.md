---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q186"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 40
question_label: "Sample Test 40"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q186.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 37-42, find the convergence set for the power series.

$$\sum_{n=0}^{\infty} \frac{3^n x^{3n}}{(3n)!}$$

## Hint

Apply the ratio test. The factorial in the denominator dominates every power of $n$.

## Solution

Let $a_n = \frac{3^n x^{3n}}{(3n)!}$. Then
$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{3^{n+1}|x|^{3n+3}}{(3n+3)!}\cdot\frac{(3n)!}{3^n|x|^{3n}} = \frac{3|x|^3 (3n)!}{(3n+3)!} = \frac{3|x|^3}{(3n+1)(3n+2)(3n+3)}.$$
For every fixed $x$, this tends to $0$ as $n \to \infty$. The ratio test then gives convergence for every $x$.

The convergence set is $(-\infty, \infty)$ (radius of convergence $\infty$).
