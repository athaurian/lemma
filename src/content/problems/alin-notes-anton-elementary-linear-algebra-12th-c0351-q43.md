---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 43
question_label: "Chapter 5 Supplementary Exercise 20"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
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

Show that the matrices

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{bmatrix} \quad \text{and} \quad D = \begin{bmatrix} d_1 & 0 & 0 \\ 0 & d_2 & 0 \\ 0 & 0 & d_3 \end{bmatrix}$$

are similar if

$$d_k = \cos\frac{2\pi k}{3} + i\sin\frac{2\pi k}{3} \quad (k = 1, 2, 3).$$

## Hint

The $d_k$ are the three cube roots of unity. Compute the eigenvalues of $A$ and check that they are distinct.

## Solution

The characteristic polynomial of $A$ is

$$\det(\lambda I - A) = \lambda^3 - 1 = (\lambda-1)(\lambda^2+\lambda+1),$$

whose roots are the cube roots of unity. Since $d_k = e^{2\pi i k/3}$ for $k = 1,2,3$ are exactly $e^{2\pi i/3} = \omega$, $\omega^2$, and $1$, the matrices $A$ and $D = \operatorname{diag}(\omega, \omega^2, 1)$ have the same eigenvalues.

$A$ has three distinct eigenvalues, hence it is diagonalizable: there is an invertible $P$ with $A = PMP^{-1}$ where $M$ is the diagonal matrix of its eigenvalues. Since $D$ is just $M$ with the eigenvalues in another order, there is a permutation matrix $Q$ with $D = QMQ^{-1}$, so

$$A = P Q^{-1} D Q P^{-1} = (PQ^{-1}) D (PQ^{-1})^{-1},$$

which shows that $A$ and $D$ are similar.

