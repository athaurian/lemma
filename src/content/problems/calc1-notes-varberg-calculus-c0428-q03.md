---
id: "calc1-notes-varberg-calculus-c0428-q03"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Section 7.9 Chapter Review"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 58
question_label: "7.9 Review Exercise 58"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "derivative-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q03.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The book prints no answer key for the review exercises, so the result was checked with SymPy."
---

## Problem

A rod has density $d(x) = \dfrac{1}{1+x^3}$. Use Newton's method to find the value of $c$ so that the mass of the rod from $0$ to $c$ is $0.5$.

## Hint

The mass is $m(c) = \int_0^c d(x)\,dx$. Apply Newton's method to $F(c) = m(c) - 0.5$, for which $F'(c) = d(c)$ by the Fundamental Theorem of Calculus.

## Solution

The mass of the rod from $0$ to $c$ is
$$m(c) = \int_0^c \frac{dx}{1+x^3},$$
so $c$ is the root of $F(c) = m(c) - 0.5$. By the Fundamental Theorem of Calculus, $F'(c) = \dfrac{1}{1+c^3}$, and Newton's method reads
$$c_{n+1} = c_n - \frac{F(c_n)}{F'(c_n)} = c_n - (1+c_n^3)\left(\int_0^{c_n}\frac{dx}{1+x^3} - 0.5\right).$$

An antiderivative, from partial fractions, is
$$\int \frac{dx}{1+x^3} = \frac{1}{3}\ln(x+1) - \frac{1}{6}\ln(x^2-x+1) + \frac{\sqrt{3}}{3}\arctan\!\left(\frac{2x-1}{\sqrt{3}}\right).$$

Starting at $c_0 = 0.5$:

| $n$ | $c_n$ | $m(c_n)$ |
| --- | --- | --- |
| 0 | 0.5 | 0.485402 |
| 1 | 0.516423 | 0.499919 |
| 2 | 0.5165151 | 0.499999997 |
| 3 | 0.516515054 | 0.5 |

The iteration converges quadratically to $c \approx \boxed{0.5165}$ (the mass is $0.5$ to nine decimals after three steps).
