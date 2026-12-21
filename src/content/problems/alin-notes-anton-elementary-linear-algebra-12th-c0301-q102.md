---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 102
question_label: "5.1 Exercise 37"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that the characteristic polynomial of an $n \times n$ matrix $A$ has degree $n$ and that the coefficient of $\lambda^{n}$ in that polynomial is $1$.

## Hint

Use the permutation expansion of the determinant and observe that only the identity permutation contributes a term of degree $n$ (and of degree $n - 1$).

## Solution

The characteristic polynomial is $p(\lambda) = \det(\lambda I - A)$, and the determinant expands over permutations $\sigma$ of $\{1, \dots, n\}$:

$$\det(\lambda I - A) = \sum_{\sigma} \operatorname{sgn}(\sigma) \prod_{i=1}^{n} \left(\lambda\delta_{i,\sigma(i)} - a_{i,\sigma(i)}\right),$$

where $\delta_{i,\sigma(i)}$ is $1$ when $\sigma(i) = i$ and $0$ otherwise.

For the identity permutation, the product is

$$\prod_{i=1}^{n} (\lambda - a_{ii}),$$

which has degree $n$ with leading term $\lambda^{n}$, so it contributes $1$ to the coefficient of $\lambda^{n}$.

For any other permutation $\sigma$, at least two indices satisfy $\sigma(i) \neq i$: a permutation that moves elements cannot move exactly one. For each such $i$ the corresponding factor is the constant $-a_{i,\sigma(i)}$, while every remaining factor has degree at most $1$. Hence such a term has degree at most $n - 2$ and cannot contribute to $\lambda^{n}$.

Therefore $p(\lambda)$ has degree exactly $n$, and the coefficient of $\lambda^{n}$ is $1$.
