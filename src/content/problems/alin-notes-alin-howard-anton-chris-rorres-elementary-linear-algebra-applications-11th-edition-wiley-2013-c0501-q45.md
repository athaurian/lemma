---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q45.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 513 / book p. 499)"
rubric_files: []
has_diagram: false
---

## Problem

Use the method of Example 1 and the $LU$-decomposition
$$\begin{bmatrix} 3 & -6 & -3 \\ 2 & 0 & 6 \\ -4 & 7 & 4 \end{bmatrix} = \begin{bmatrix} 3 & 0 & 0 \\ 2 & 4 & 0 \\ -4 & -1 & 2 \end{bmatrix}\begin{bmatrix} 1 & -2 & -1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix}$$
to solve the system
$$3x_1 - 6x_2 - 3x_3 = -3, \qquad 2x_1 + 6x_3 = -22, \qquad -4x_1 + 7x_2 + 4x_3 = 3.$$

## Hint

Solve $L\mathbf{y} = \mathbf{b}$ first, then $U\mathbf{x} = \mathbf{y}$.

## Solution

Forward substitution in $L\mathbf{y} = \mathbf{b} = (-3, -22, 3)^T$:
$$3y_1 = -3 \Rightarrow y_1 = -1, \qquad 2y_1 + 4y_2 = -22 \Rightarrow y_2 = -5, \qquad -4y_1 - y_2 + 2y_3 = 3 \Rightarrow y_3 = -3.$$
Back substitution in $U\mathbf{x} = \mathbf{y}$:
$$x_3 = -3, \qquad x_2 + 2x_3 = -5 \Rightarrow x_2 = 1, \qquad x_1 - 2x_2 - x_3 = -1 \Rightarrow x_1 = -2.$$
Hence $\mathbf{x} = (-2, 1, -3)$.
