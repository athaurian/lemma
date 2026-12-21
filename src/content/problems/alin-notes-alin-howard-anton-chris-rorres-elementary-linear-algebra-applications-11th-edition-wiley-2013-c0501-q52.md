---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q52.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 514 / book p. 500)"
rubric_files: []
has_diagram: false
---

## Problem

Let
$$A = \begin{bmatrix} 2 & 1 & -1 \\ -2 & -1 & 2 \\ 2 & 1 & 0 \end{bmatrix}.$$

(a) Find an $LU$-decomposition of $A$.

(b) Express $A$ in the form $A = L_1DU_1$, where $L_1$ is lower triangular with 1's along the main diagonal, $U_1$ is upper triangular, and $D$ is a diagonal matrix.

(c) Express $A$ in the form $A = L_2U_2$, where $L_2$ is lower triangular with 1's along the main diagonal and $U_2$ is upper triangular.

## Hint

Reduce $A$ without row interchanges and record the multipliers. Note that $A$ is singular, so the last pivot is $0$.

## Solution

Elimination with multipliers $m_{21} = -1$, $m_{31} = 1$ gives rows $[0, 0, 1]$ and $[0, 0, 1]$, and then $m_{32} = 1$ gives $[0, 0, 0]$. So
$$A = \begin{bmatrix} 2 & 0 & 0 \\ -2 & 1 & 0 \\ 2 & 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & 1/2 & -1/2 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}.$$

(a) This is an $LU$-decomposition (with a zero row in $U$, since $A$ is singular).

(b) Shifting the diagonal of $L$ into a diagonal matrix $D = \operatorname{diag}(2, 1, 1)$:
$$A = \begin{bmatrix} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 1 & 1 & 1 \end{bmatrix}\begin{bmatrix} 2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 1/2 & -1/2 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}.$$
Here $L_1$ has 1's on its diagonal, $D$ is diagonal, and $U_1$ is upper triangular. Since $A$ is singular, $U_1$ cannot have a full set of 1's on its diagonal.

(c) Multiplying $D U_1$:
$$A = \begin{bmatrix} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 1 & 1 & 1 \end{bmatrix}\begin{bmatrix} 2 & 1 & -1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}.$$
This has the required form with $L_2$ unit lower triangular and $U_2$ upper triangular.
