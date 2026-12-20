---
id: "alin-quiz-npc-pr-1-13092017-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 18
question_label: "C.3"
points: 13
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
correct_choice:
  - "A^{-1} = [[-1, 1, 0], [1, -3/2, 1], [0, 1, -1]]"
  - "x = (5, -11/2, 4)"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-1-13092017-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

3. [13] Carilah invers dari matriks $A = \begin{bmatrix} 1 & 2 & 2 \\ 2 & 2 & 2 \\ 2 & 2 & 1 \end{bmatrix}$ menggunakan operasi baris elementer. Kemudian, tentukan solusi dari SPL Ax = b bila $\mathbf{b} = \begin{bmatrix} 2 \\ 7 \\ 3 \end{bmatrix}$.

## Hint

Row-reduce the augmented matrix $[A \mid I]$ until the left block becomes $I$. The right block is then $A^{-1}$, and the solution is $A^{-1}\mathbf{b}$.

## Solution

Start with $I_3$ appended on the right:

$$[A \mid I] = \begin{bmatrix} 1 & 2 & 2 & 1 & 0 & 0 \\ 2 & 2 & 2 & 0 & 1 & 0 \\ 2 & 2 & 1 & 0 & 0 & 1 \end{bmatrix}$$

$R_2 \leftarrow R_2 - 2R_1$, $R_3 \leftarrow R_3 - 2R_1$:

$$\begin{bmatrix} 1 & 2 & 2 & 1 & 0 & 0 \\ 0 & -2 & -2 & -2 & 1 & 0 \\ 0 & -2 & -3 & -2 & 0 & 1 \end{bmatrix}$$

$R_2 \leftarrow -\frac{1}{2}R_2$:

$$\begin{bmatrix} 1 & 2 & 2 & 1 & 0 & 0 \\ 0 & 1 & 1 & 1 & -\frac{1}{2} & 0 \\ 0 & -2 & -3 & -2 & 0 & 1 \end{bmatrix}$$

$R_3 \leftarrow R_3 + 2R_2$:

$$\begin{bmatrix} 1 & 2 & 2 & 1 & 0 & 0 \\ 0 & 1 & 1 & 1 & -\frac{1}{2} & 0 \\ 0 & 0 & -1 & 0 & -1 & 1 \end{bmatrix}$$

$R_3 \leftarrow -R_3$:

$$\begin{bmatrix} 1 & 2 & 2 & 1 & 0 & 0 \\ 0 & 1 & 1 & 1 & -\frac{1}{2} & 0 \\ 0 & 0 & 1 & 0 & 1 & -1 \end{bmatrix}$$

$R_2 \leftarrow R_2 - R_3$, $R_1 \leftarrow R_1 - 2R_3$:

$$\begin{bmatrix} 1 & 2 & 0 & 1 & -2 & 2 \\ 0 & 1 & 0 & 1 & -\frac{3}{2} & 1 \\ 0 & 0 & 1 & 0 & 1 & -1 \end{bmatrix}$$

$R_1 \leftarrow R_1 - 2R_2$:

$$\begin{bmatrix} 1 & 0 & 0 & -1 & 1 & 0 \\ 0 & 1 & 0 & 1 & -\frac{3}{2} & 1 \\ 0 & 0 & 1 & 0 & 1 & -1 \end{bmatrix}$$

Hence

$$A^{-1} = \begin{bmatrix} -1 & 1 & 0 \\ 1 & -\frac{3}{2} & 1 \\ 0 & 1 & -1 \end{bmatrix}.$$

Check: $A A^{-1} = I_3$.

For the system, since $A$ is invertible,

$$\mathbf{x} = A^{-1}\mathbf{b} = \begin{bmatrix} -1 & 1 & 0 \\ 1 & -\frac{3}{2} & 1 \\ 0 & 1 & -1 \end{bmatrix}\begin{bmatrix} 2 \\ 7 \\ 3 \end{bmatrix} = \begin{bmatrix} 5 \\ -\frac{11}{2} \\ 4 \end{bmatrix}.$$

Check by substitution: $A\mathbf{x} = \begin{bmatrix} 5 - 11 + 8 \\ 10 - 11 + 8 \\ 10 - 11 + 4 \end{bmatrix} = \begin{bmatrix} 2 \\ 7 \\ 3 \end{bmatrix}$.