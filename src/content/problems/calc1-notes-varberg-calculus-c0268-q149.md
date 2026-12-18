---
id: "calc1-notes-varberg-calculus-c0268-q149"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q149.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 295 / book p. 290)"
---

## Problem

Use a graphing calculator to graph the integrand. Then use the Boundedness Property (Theorem C) to find a lower bound and an upper bound for the definite integral.

$$\int_2^4(x+6)^5\,dx$$

## Hint

On $[2,4]$ the integrand lies between $8^5$ and $10^5$.

## Solution

The integrand $(x+6)^5$ is increasing on $[2,4]$, with minimum $8^5 = 32{,}768$ and maximum $10^5 = 100{,}000$. By the Boundedness Property, with interval length $2$,

$$\boxed{65{,}536 \le \int_2^4(x+6)^5\,dx \le 200{,}000}.$$

The exact value is $\frac{10^6-8^6}{6} = \frac{737{,}856}{6} = 122{,}976$, comfortably inside the bounds.
