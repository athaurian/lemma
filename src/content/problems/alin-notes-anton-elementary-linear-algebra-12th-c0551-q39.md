---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 9 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch9supp"
question_number: 39
question_label: "7"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 558 / book p. 544)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that a symmetric matrix $A$ has distinct eigenvalues $\lambda_1 = 8$, $\lambda_2 = 1.4$, $\lambda_3 = 2.3$, and $\lambda_4 = -8.1$. What can you say about the convergence of the Rayleigh quotients?

## Hint

The Rayleigh quotient converges to the eigenvalue of largest magnitude. Its error shrinks by roughly the ratio of the second-largest magnitude to the largest.

## Solution

The dominant eigenvalue is $\lambda_4 = -8.1$, because $|-8.1| = 8.1$ is larger than $|8|$, $|2.3|$, and $|1.4|$. The Rayleigh quotients, which are scalar quantities that converge to the dominant eigenvalue, therefore converge to $-8.1$ rather than to the largest positive eigenvalue $8$.

The convergence is slow. The error is asymptotically reduced by a factor of roughly
$$
\left|\frac{\lambda_{\text{second}}}{\lambda_{\text{dominant}}}\right| = \frac{8}{8.1} \approx 0.988
$$
per iteration (the ratio is squared for the Rayleigh quotient), so many iterations are needed before the quotient stabilizes near $-8.1$. Because the dominant eigenvalue is negative, successive quotients may approach $-8.1$ while oscillating in sign.
