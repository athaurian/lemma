---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 37
question_label: "Chapter 5 Supplementary Exercise 14"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove: If $A$ is an $n \times n$ matrix with real entries and $n$ is odd, then $A$ has at least one real eigenvalue.

## Hint

Look at the characteristic polynomial: real coefficients, odd degree.

## Solution

The characteristic polynomial $p(\lambda) = \det(\lambda I - A)$ has real coefficients because $A$ has real entries. Its leading term is $\lambda^n$ with $n$ odd, so

$$\lim_{\lambda \to +\infty} p(\lambda) = +\infty \quad \text{and} \quad \lim_{\lambda \to -\infty} p(\lambda) = -\infty.$$

By the intermediate value theorem $p$ has a real root $\lambda_0$, and every root of the characteristic polynomial is an eigenvalue. Hence $A$ has at least one real eigenvalue.

(Equivalently, nonreal eigenvalues of a real matrix occur in conjugate pairs, so an odd number of eigenvalues cannot all be nonreal.)

