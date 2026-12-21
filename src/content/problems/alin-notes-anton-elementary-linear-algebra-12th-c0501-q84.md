---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q84"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q84.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Let $L : M_{22} \to M_{22}$ be the linear operator that is defined by $L(M) = M^T$. Find the matrix for $L$ with respect to the standard basis for $M_{22}$.

## Hint

Apply $L$ to each of $E_{11}, E_{12}, E_{21}, E_{22}$ and write the results as coordinate vectors.

## Solution

With the standard basis in the order $E_{11}, E_{12}, E_{21}, E_{22}$:

$$L(E_{11}) = E_{11}, \quad L(E_{12}) = E_{21}, \quad L(E_{21}) = E_{12}, \quad L(E_{22}) = E_{22}.$$

Hence the matrix is

$$\begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$
