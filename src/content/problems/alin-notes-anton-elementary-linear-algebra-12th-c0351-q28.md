---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 28
question_label: "Chapter 5 Supplementary Exercise 5"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 353 / book p. 339)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove: If $A$ is a square matrix and $p(\lambda) = \det(\lambda I - A)$ is the characteristic polynomial of $A$, then the coefficient of $\lambda^{n-1}$ in $p(\lambda)$ is the negative of the trace of $A$.

## Hint

Expand the determinant as a sum over permutations and note which terms can contribute $\lambda^{n-1}$.

## Solution

By definition,

$$p(\lambda) = \det(\lambda I - A) = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma)\prod_{i=1}^{n}(\lambda I - A)_{i,\sigma(i)}.$$

The diagonal term $(\lambda I - A)_{ii} = \lambda - a_{ii}$ contributes only for the identity permutation, giving

$$\prod_{i=1}^n (\lambda - a_{ii}) = \lambda^n - \left(\sum_{i=1}^n a_{ii}\right)\lambda^{n-1} + \cdots$$

Every other permutation $\sigma$ has at least one index with $\sigma(i) \neq i$, so its product contains at most $n-2$ factors from the diagonal and hence has degree at most $n-2$ in $\lambda$. Therefore no other term contributes to $\lambda^{n-1}$, and the coefficient of $\lambda^{n-1}$ in $p(\lambda)$ is $-\sum_i a_{ii} = -\operatorname{tr}(A)$.

