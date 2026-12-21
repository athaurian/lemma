---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

3. Let $M_{22}$ have the inner product $\langle U, V\rangle = \operatorname{tr}(U^TV) = \operatorname{tr}(VU^T)$ that was defined in Example 6 of Section 6.1. Describe the orthogonal complement of
(a) the subspace of all diagonal matrices.
(b) the subspace of symmetric matrices.

## Hint

For this inner product $\langle U,V\rangle = \sum_{ij}u_{ij}v_{ij}$. Test against arbitrary diagonal or symmetric matrices, and split a matrix into its symmetric and skew-symmetric parts.

## Solution

(a) Let $D$ be diagonal. For any $2 \times 2$ matrix $M$, $\langle M, D\rangle = m_{11}d_{11} + m_{22}d_{22}$. This vanishes for every diagonal $D$ exactly when $m_{11} = m_{22} = 0$. So the orthogonal complement is the set of matrices with zero diagonal entries:
$$\left\{\begin{bmatrix} 0 & a \\ b & 0 \end{bmatrix} : a, b \in R\right\}.$$
(b) Every matrix splits as $M = M_{sym} + M_{skew}$ with $M_{sym} = (M+M^T)/2$ symmetric and $M_{skew} = (M-M^T)/2$ skew-symmetric. For symmetric $S$,
$$\langle M_{skew}, S\rangle = \operatorname{tr}(M_{skew}^TS) = -\operatorname{tr}(M_{skew}S) = 0$$
since $\operatorname{tr}(M_{skew}S) = \operatorname{tr}((M_{skew}S)^T) = -\operatorname{tr}(M_{skew}S)$. Hence $\langle M, S\rangle = \langle M_{sym}, S\rangle$ for every symmetric $S$, and this is zero for all $S$ exactly when $M_{sym} = 0$. Thus the orthogonal complement is the subspace of skew-symmetric matrices,
$$\{M : M^T = -M\} = \left\{\begin{bmatrix} 0 & a \\ -a & 0 \end{bmatrix} : a \in R\right\}.$$
