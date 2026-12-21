---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 33
question_label: "T1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 501 / book p. 487)"
rubric_files: []
has_diagram: false
---

## Problem

Use the matrices $A$ and $P$ given below to construct a matrix $B = P^{-1}AP$ that is similar to $A$, and confirm, in accordance with Table 1, that $A$ and $B$ have the same determinant, trace, rank, characteristic equation, and eigenvalues.
$$A = \begin{bmatrix} -13 & -60 & -60 \\ 10 & 42 & 40 \\ -5 & -20 & -18 \end{bmatrix} \quad \text{and} \quad P = \begin{bmatrix} 1 & -1 & 1 \\ 2 & -1 & -1 \\ -1 & -1 & 0 \end{bmatrix}$$

## Hint

Compute $B = P^{-1}AP$ (start from $AP$ and solve $PB = AP$), then compare the five invariants of $A$ and $B$.

## Solution

First $P$ is invertible with $\det(P) = -5$, and solving $PB = AP$ gives
$$B = P^{-1}AP = \begin{bmatrix} 7 & -9 & -3 \\ 20 & -34 & -12 \\ -60 & 108 & 38 \end{bmatrix}.$$
The invariants of $A$:
- $\det(A) = 28$
- $\operatorname{tr}(A) = -13 + 42 - 18 = 11$
- $\operatorname{rank}(A) = 3$
- characteristic equation: $\lambda^3 - 11\lambda^2 + 32\lambda - 28 = 0$
- eigenvalues: $\lambda = 7$ and $\lambda = 2$ (multiplicity two)

The invariants of $B$:
- $\det(B) = 28$
- $\operatorname{tr}(B) = 7 - 34 + 38 = 11$
- $\operatorname{rank}(B) = 3$
- characteristic equation: $\lambda^3 - 11\lambda^2 + 32\lambda - 28 = 0$
- eigenvalues: $\lambda = 7$ and $\lambda = 2$ (multiplicity two)

All five agree, as Table 1 predicts for similar matrices.
