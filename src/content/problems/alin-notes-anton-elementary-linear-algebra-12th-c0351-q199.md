---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q199"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 199
question_label: "6.3 Exercise 49"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q199.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The columns of A are linearly dependent, so R is singular; the QR factorization still exists with a zero diagonal entry."
---

## Problem

Find a $QR$-decomposition of the matrix

$$A = \begin{bmatrix} 1 & 0 & 1 \\ -1 & 1 & 1 \\ 1 & 0 & 1 \\ -1 & 1 & 1 \end{bmatrix}.$$

## Hint

Apply Gram–Schmidt to the columns of $A$ and observe what happens to the third column.

## Solution

The columns are $u_1 = (1,-1,1,-1)$, $u_2 = (0,1,0,1)$, $u_3 = (1,1,1,1)$, and $u_3 = u_1+2u_2$, so they are linearly dependent. Gram–Schmidt gives

$$q_1 = \tfrac12(1,-1,1,-1), \quad q_2 = \tfrac12(1,1,1,1), \quad v_3 = 0.$$

Complete $q_1, q_2$ to an orthonormal basis of $R^4$ with $q_3 = \tfrac12(1,-1,-1,1)$ and $q_4 = \tfrac12(1,1,-1,-1)$, and set $Q = [q_1\ q_2\ q_3\ q_4]$. Then

$$R = Q^TA = \begin{bmatrix} 2 & -1 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$

which is upper triangular with a zero diagonal entry because the columns of $A$ are dependent. Thus $A = QR$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q199.py` checks $A = QR$ and $R_{33} = 0$.
