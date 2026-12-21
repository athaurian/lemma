---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 9 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch9supp"
question_number: 38
question_label: "6"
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

Consider the symmetric matrix
$$
A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.
$$
Discuss the behavior of the power sequence
$$
\mathbf{x}_0, \, \mathbf{x}_1, \ldots, \, \mathbf{x}_k, \ldots
$$
with Euclidean scaling for a general nonzero vector $\mathbf{x}_0$. What is it about the matrix that causes the observed behavior?

## Hint

Compute $A^2$ and the eigenvalues of $A$. Pay attention to the magnitudes of the eigenvalues.

## Solution

The matrix $A$ satisfies $A^2 = I$, and its eigenvalues are $\lambda_1 = 1$ (eigenvector $(1,1)$) and $\lambda_2 = -1$ (eigenvector $(1,-1)$). Both have the same magnitude, $|\lambda_1| = |\lambda_2| = 1$.

For Euclidean scaling, $\mathbf{x}_1 = A\mathbf{x}_0/\|A\mathbf{x}_0\|$ and, since $A$ is orthogonal, $\|A\mathbf{x}_0\| = \|\mathbf{x}_0\|$. Then
$$
\mathbf{x}_2 = \frac{A\mathbf{x}_1}{\|A\mathbf{x}_1\|} = \frac{A^2\mathbf{x}_0}{\|A\mathbf{x}_0\|} = \frac{\mathbf{x}_0}{\|\mathbf{x}_0\|}.
$$
Similarly $\mathbf{x}_3 = \mathbf{x}_1$, $\mathbf{x}_4 = \mathbf{x}_2$, and so on: the sequence alternates between $\mathbf{x}_1$ and $\mathbf{x}_2$, a 2-cycle. If $\mathbf{x}_0 = (a,b)$, then
$$
\mathbf{x}_1 = \frac{(b,a)}{\sqrt{a^2+b^2}}, \qquad \mathbf{x}_2 = \frac{(a,b)}{\sqrt{a^2+b^2}},
$$
so the entries are swapped at each step. If $\mathbf{x}_0$ is an eigenvector, the sequence is constant (up to the normalization).

The cause is that $A$ has no single dominant eigenvalue: the eigenvalue of largest magnitude is not unique because $|1| = |-1|$. The power method converges only when the dominant eigenvalue is strictly larger in magnitude than all the others, so it cannot settle on one eigenvector here.
