---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q178"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 178
question_label: "7.4 Exercise 22"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

22. Prove: If $\mathbf{x}^T A\mathbf{x}$ is a quadratic form whose minimum and maximum values subject to the constraint $\|\mathbf{x}\| = 1$ are $m$ and $M$, respectively, then for each number $c$ in the interval
$$m \le c \le M$$
there is a unit vector $\mathbf{x}_c$ such that $\mathbf{x}_c^T A\mathbf{x}_c = c$. [Hint: In the case where $m < M$, let $\mathbf{u}_m$ and $\mathbf{u}_M$ be unit eigenvectors of $A$ such that $\mathbf{u}_m^T A\mathbf{u}_m = m$ and $\mathbf{u}_M^T A\mathbf{u}_M = M$, and let
$$\mathbf{x}_c = \sqrt{\frac{M - c}{M - m}}\,\mathbf{u}_m + \sqrt{\frac{c - m}{M - m}}\,\mathbf{u}_M.$$
Show that $\mathbf{x}_c^T A\mathbf{x}_c = c$.]

## Hint

The extrema $m$ and $M$ are eigenvalues of the symmetric matrix $A$. Build $\mathbf{x}_c$ from the corresponding unit eigenvectors and use their orthogonality.

## Solution

Take $A$ symmetric and let $m$ and $M$ be the minimum and maximum of $\mathbf{x}^T A\mathbf{x}$ on $\|\mathbf{x}\| = 1$.

If $m = M$, then $\mathbf{x}^T A\mathbf{x} = m$ for every unit vector, so any unit vector serves as $\mathbf{x}_c$ when $c = m$.

Now suppose $m < M$. By the spectral theorem, the extrema are attained at unit eigenvectors, so choose unit eigenvectors $\mathbf{u}_m$ and $\mathbf{u}_M$ with
$$\mathbf{u}_m^T A\mathbf{u}_m = m, \qquad \mathbf{u}_M^T A\mathbf{u}_M = M.$$
Eigenvectors of a symmetric matrix belonging to distinct eigenvalues are orthogonal, so $\mathbf{u}_m^T\mathbf{u}_M = 0$.

For $m \le c \le M$ define
$$\mathbf{x}_c = \sqrt{\frac{M - c}{M - m}}\,\mathbf{u}_m + \sqrt{\frac{c - m}{M - m}}\,\mathbf{u}_M.$$
Then
$$\|\mathbf{x}_c\|^2 = \frac{M - c}{M - m} + \frac{c - m}{M - m} = 1,$$
so $\mathbf{x}_c$ is a unit vector, and
$$\mathbf{x}_c^T A\mathbf{x}_c = \frac{M - c}{M - m}\,m + \frac{c - m}{M - m}\,M = \frac{mM - mc + Mc - Mm}{M - m} = \frac{c(M - m)}{M - m} = c.$$
This proves the claim.
