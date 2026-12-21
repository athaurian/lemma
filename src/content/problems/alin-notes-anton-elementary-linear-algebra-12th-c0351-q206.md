---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q206"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 206
question_label: "6.3 Exercise T1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q206.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Use the Gram–Schmidt process to find an orthonormal basis relative to the Euclidean inner product for the column space of

$$A = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 2 \\ 2 & -1 & 1 & 1 \end{bmatrix}.$$

b. Use the method of Example 9 to find a $QR$-decomposition of $A$.

## Hint

Apply Gram–Schmidt to the four columns, then form $R = Q^TA$.

## Solution

a. The columns of $A$ are linearly independent (rank 4), and Gram–Schmidt gives the orthonormal basis

$$q_1 = \tfrac{1}{\sqrt6}(1,1,0,2), \quad q_2 = \tfrac{1}{\sqrt{102}}(7,1,6,-4), \quad q_3 = \tfrac{1}{\sqrt{119}}(5,-9,-3,2), \quad q_4 = \tfrac{1}{\sqrt7}(-1,-1,2,1).$$

b. With $Q = [q_1\ q_2\ q_3\ q_4]$,

$$R = Q^TA = \begin{bmatrix} \sqrt6 & -\sqrt6/6 & \sqrt6/2 & 2\sqrt6/3 \\ 0 & \sqrt{102}/6 & \sqrt{102}/34 & 8\sqrt{102}/51 \\ 0 & 0 & \sqrt{119}/17 & -8\sqrt{119}/119 \\ 0 & 0 & 0 & 3\sqrt7/7 \end{bmatrix},$$

and $A = QR$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q206.py` checks orthonormality, $A = QR$, and the triangular shape of $R$.
