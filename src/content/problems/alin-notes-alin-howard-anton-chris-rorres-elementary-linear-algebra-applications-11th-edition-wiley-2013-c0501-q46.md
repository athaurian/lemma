---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q46.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 513 / book p. 499)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, find an $LU$-decomposition of the coefficient matrix, and then use the method of Example 1 to solve the system.
$$\begin{bmatrix} 2 & 8 \\ -1 & -1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} -2 \\ -2 \end{bmatrix}$$

## Hint

Reduce the matrix to a row echelon form without row interchanges and record the multipliers.

## Solution

Elimination: add $\frac{1}{2}$ times row 1 to row 2. The second pivot is $-1 + 4 = 3$, so
$$\begin{bmatrix} 2 & 8 \\ -1 & -1 \end{bmatrix} = \begin{bmatrix} 2 & 0 \\ -1 & 3 \end{bmatrix}\begin{bmatrix} 1 & 4 \\ 0 & 1 \end{bmatrix}.$$
Solve $L\mathbf{y} = \mathbf{b} = (-2, -2)^T$: $2y_1 = -2 \Rightarrow y_1 = -1$, then $-y_1 + 3y_2 = -2 \Rightarrow y_2 = -1$.

Solve $U\mathbf{x} = \mathbf{y}$: $x_2 = -1$, then $x_1 + 4x_2 = -1 \Rightarrow x_1 = 3$.

Hence $x_1 = 3$, $x_2 = -1$.
