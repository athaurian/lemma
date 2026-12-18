---
id: calc1-notes-varberg-calculus-c0268-q151
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.3
paper_slug: calc1-notes-varberg-calculus-c0268-ps53
question_number: 46
question_label: '46'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q151.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 295 / book p. 290)
duplicate_of: calc1-notes-varberg-calculus-c0268-q150
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q150
---

## Problem

Use a graphing calculator to graph the integrand. Then use the Boundedness Property (Theorem C) to find a lower bound and an upper bound for the definite integral.

$$\int_{10}^{20}\left(1+\frac{5}{x}\right)dx$$

## Hint

On $[10,20]$ the integrand decreases from $1.5$ to $1.25$.

## Solution

The integrand $1+\frac5x$ is decreasing on $[10,20]$, with minimum $\frac54$ and maximum $\frac32$. By the Boundedness Property, with interval length $10$,

$$\boxed{\frac{25}{2} \le \int_{10}^{20}\left(1+\frac{5}{x}\right)dx \le 15}.$$

The exact value is $10+5\ln 2 \approx 13.47$.
