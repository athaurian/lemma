---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q47.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 513 / book p. 499)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, find an $LU$-decomposition of the coefficient matrix, and then use the method of Example 1 to solve the system.
$$\begin{bmatrix} -5 & -10 \\ 6 & 5 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} -10 \\ 19 \end{bmatrix}$$

## Hint

The multiplier for the second row is $6/(-5)$.

## Solution

Elimination: the multiplier is $-\frac{6}{5}$, and $5 + \frac{6}{5}(-10) = 5 - 12 = -7$. Hence
$$\begin{bmatrix} -5 & -10 \\ 6 & 5 \end{bmatrix} = \begin{bmatrix} -5 & 0 \\ 6 & -7 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}.$$
Solve $L\mathbf{y} = \mathbf{b} = (-10, 19)^T$: $-5y_1 = -10 \Rightarrow y_1 = 2$, then $6y_1 - 7y_2 = 19 \Rightarrow y_2 = -1$.

Solve $U\mathbf{x} = \mathbf{y}$: $x_2 = -1$, then $x_1 + 2x_2 = 2 \Rightarrow x_1 = 4$.

Hence $x_1 = 4$, $x_2 = -1$.
