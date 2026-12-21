---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 535 / book p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

A polar decomposition of an $n \times n$ matrix $A$ is a factorization $A = PQ$ in which $P$ is a positive semidefinite $n \times n$ matrix with the same rank as $A$, and $Q$ is an orthogonal $n \times n$ matrix.

(a) Prove that if $A = U\Sigma V^T$ is the singular value decomposition of $A$, then $A = (U\Sigma U^T)(UV^T)$ is a polar decomposition of $A$.

(b) Find a polar decomposition of the matrix in Exercise 5.

## Hint

$U\Sigma U^T$ is symmetric with eigenvalues the diagonal entries of $\Sigma$, and $UV^T$ is orthogonal.

## Solution

(a) Let $P = U\Sigma U^T$ and $Q = UV^T$. Then $PQ = U\Sigma U^TUV^T = U\Sigma V^T = A$.

The matrix $P$ is symmetric, and its eigenvalues are the diagonal entries $\sigma_1, \dots, \sigma_n$ of $\Sigma$, which are nonnegative, so $P$ is positive semidefinite. Its rank equals the number of positive singular values, which is the rank of $A$. Finally,
$$QQ^T = (UV^T)(VU^T) = UIU^T = I,$$
so $Q$ is orthogonal. Hence $A = PQ$ is a polar decomposition.

(b) For $A = \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$ from Exercise 5, we found
$$U = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} \sqrt{2} & 0 \\ 0 & \sqrt{2} \end{bmatrix}, \qquad V = I.$$
Then $P = U\Sigma U^T = \sqrt{2}\,UU^T = \sqrt{2}I$ and $Q = UV^T = U$. So
$$A = (\sqrt{2}I)\frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix},$$
and indeed $\sqrt{2}I \cdot U = A$.
