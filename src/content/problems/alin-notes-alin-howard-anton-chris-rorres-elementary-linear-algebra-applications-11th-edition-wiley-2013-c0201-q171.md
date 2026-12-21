---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q171"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 171
question_label: "19"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 228)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

In each part, let $T_A: \mathbb{R}^3 \to \mathbb{R}^3$ be multiplication by $A$ and find the dimension of the subspace of $\mathbb{R}^3$ consisting of all vectors $\mathbf{x}$ for which $T_A(\mathbf{x}) = \mathbf{0}$.

(a) $A = \begin{bmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & 0 & 1 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 2 & 0 \\ 1 & 2 & 0 \\ 1 & 2 & 0 \end{bmatrix}$

(c) $A = \begin{bmatrix} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 1 & 1 & 1 \end{bmatrix}$

## Hint

The subspace is the null space of $A$, whose dimension is $3 - \operatorname{rank}(A)$.

## Solution

(a) The first two rows are independent while the third equals the second, so $\operatorname{rank}(A) = 2$ and the null space has dimension $3 - 2 = 1$.

(b) All three rows are equal, so $\operatorname{rank}(A) = 1$ and the null space has dimension $3 - 1 = 2$.

(c) $A$ is lower triangular with diagonal entries $1, 1, 1$, so $\det(A) = 1 \neq 0$ and $\operatorname{rank}(A) = 3$. The null space is $\{\mathbf{0}\}$, of dimension $0$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 19. (a) $1$ (b) $2$ (c) $1$

[Verification Note: SymPy gives $\det A = 1$ for the matrix in (c), so its null space is $\{\mathbf{0}\}$ and the dimension is $0$, not $1$. The printed answer (c) $1$ appears to be a typo.]
