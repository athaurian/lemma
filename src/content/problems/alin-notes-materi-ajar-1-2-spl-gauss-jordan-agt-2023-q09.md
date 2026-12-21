---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 9
question_label: "Mencari solusi dengan Aturan Cramer"
points: null
language: "id"
topics:
  - "linear-systems"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 34)"
rubric_files: []
has_diagram: false
---

## Problem

Mencari solusi dengan Aturan Cramer

Berikan contoh menentukan penyelesaian spl dengan menerapkan Aturan Cramer.

Perhatikan syarat agar Aturan Cramer dapat diterapkan.

Catatan: Penurunan Aturan Cramer akan dibahas pada Bab 3

## Hint

Cramer's rule needs $\det(A) \ne 0$. For each unknown, replace the corresponding column of $A$ by $b$ and divide that determinant by $\det(A)$.

## Solution

Aturan Cramer applies to $Ax = b$ when $A$ is invertible ($\det(A) \ne 0$). Its solution is

$$x_i = \frac{\det(A_i)}{\det(A)},$$

where $A_i$ is $A$ with column $i$ replaced by $b$.

One example:

$$
\begin{aligned}
x + 2y + z &= 4 \\
2x - y + z &= -1 \\
x + y - z &= 4
\end{aligned}
$$

Here

$$
A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & -1 & 1 \\ 1 & 1 & -1 \end{pmatrix},
\qquad
b = \begin{pmatrix} 4 \\ -1 \\ 4 \end{pmatrix},
\qquad
\det(A) = 9 \ne 0,
$$

so Cramer's rule applies. Replacing one column at a time:

$$
A_1 = \begin{pmatrix} 4 & 2 & 1 \\ -1 & -1 & 1 \\ 4 & 1 & -1 \end{pmatrix},
\ \det(A_1) = 9,
\qquad
A_2 = \begin{pmatrix} 1 & 4 & 1 \\ 2 & -1 & 1 \\ 1 & 4 & -1 \end{pmatrix},
\ \det(A_2) = 18,
$$

$$
A_3 = \begin{pmatrix} 1 & 2 & 4 \\ 2 & -1 & -1 \\ 1 & 1 & 4 \end{pmatrix},
\ \det(A_3) = -9.
$$

Therefore

$$x = \frac{9}{9} = 1, \quad y = \frac{18}{9} = 2, \quad z = \frac{-9}{9} = -1.$$

Check: $x + 2y + z = 1 + 4 - 1 = 4$, $2x - y + z = 2 - 2 - 1 = -1$ and $x + y - z = 1 + 2 + 1 = 4$. If $\det(A) = 0$, Cramer's rule cannot be used and the system needs a different method.
