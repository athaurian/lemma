---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 357 / book p. 343)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $A$ is a square matrix and $p(\lambda) = \det(\lambda I - A)$ is the characteristic polynomial of $A$, then the coefficient of $\lambda^{n-1}$ in $p(\lambda)$ is the negative of the trace of $A$.

## Hint

Use the Leibniz formula for the determinant and observe that only the identity permutation can contribute a term of degree $n-1$ in $\lambda$.

## Solution

Write $A = [a_{ij}]$ and expand $\det(\lambda I - A)$ by the Leibniz formula:
$$p(\lambda) = \sum_{\sigma} \operatorname{sgn}(\sigma) \prod_{i=1}^{n} \left(\lambda \delta_{i,\sigma(i)} - a_{i,\sigma(i)}\right),$$
where $\sigma$ runs over all permutations of $\{1, \ldots, n\}$.

In the term of a permutation $\sigma$, the factor $i$ contains $\lambda$ exactly when $\sigma(i) = i$, so the degree in $\lambda$ of that term equals the number of fixed points of $\sigma$. A permutation other than the identity fixes at most $n - 2$ points (if it fixed $n - 1$ points, the remaining one would be fixed too), so every non-identity term has degree at most $n - 2$ and cannot contribute to the $\lambda^{n-1}$ coefficient.

The identity permutation contributes
$$\prod_{i=1}^{n} (\lambda - a_{ii}) = \lambda^n - \left(\sum_{i=1}^{n} a_{ii}\right)\lambda^{n-1} + \cdots$$
Hence the coefficient of $\lambda^{n-1}$ in $p(\lambda)$ is
$$-\sum_{i=1}^{n} a_{ii} = -\operatorname{tr}(A).$$
