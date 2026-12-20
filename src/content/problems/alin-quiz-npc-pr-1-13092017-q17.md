---
id: "alin-quiz-npc-pr-1-13092017-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 17
question_label: "C.2"
points: 30
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
correct_choice:
  - "a. (x, y, z) = (2, 3, -5)"
  - "b. infinitely many solutions: y = -1, x = 7/2 - z/2, z free"
  - "c. no solution (inconsistent)"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-1-13092017-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 5)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

2. [30] Selesaikan SPL berikut dengan Eliminasi Gauss-Jordan! Tandailah matriks-matriks augmented pada tiap proses Eliminasi Gauss-Jordan Anda yang termasuk EB dan EBT.

a. $5x + y + z = 8$
$2x + 3y = 13$
$x + 2y + 2z = -2$

b. $2x + y + z = 6$
$2x + z = 7$
$2y = -2$

c. $6x + 2y - z = 7$
$x + 3z = 10$
$2x + 6z = 15$

## Hint

Reduce each augmented matrix to EBT, one leading 1 at a time, and note after each step whether the matrix is only EB (leading entries right of the row above) or already EBT (each leading 1 alone in its column).

## Solution

### Part a

$$M_0 = \begin{bmatrix} 5 & 1 & 1 & 8 \\ 2 & 3 & 0 & 13 \\ 1 & 2 & 2 & -2 \end{bmatrix}$$

$M_0$ is not EB: the leading entry of row 3 is in column 1, the same column as the leading entry of row 1.

$R_1 \leftrightarrow R_3$:

$$M_1 = \begin{bmatrix} 1 & 2 & 2 & -2 \\ 2 & 3 & 0 & 13 \\ 5 & 1 & 1 & 8 \end{bmatrix}$$

$R_2 \leftarrow R_2 - 2R_1$, $R_3 \leftarrow R_3 - 5R_1$:

$$M_2 = \begin{bmatrix} 1 & 2 & 2 & -2 \\ 0 & -1 & -4 & 17 \\ 0 & -9 & -9 & 18 \end{bmatrix}$$

$M_2$ is **EB** (leading entries in columns 1, 2, 3, moving strictly right, no zero row) but not EBT (leading entries are not 1 and their columns are not reduced).

$R_2 \leftarrow -R_2$:

$$M_3 = \begin{bmatrix} 1 & 2 & 2 & -2 \\ 0 & 1 & 4 & -17 \\ 0 & -9 & -9 & 18 \end{bmatrix}$$

**EB**, not EBT.

$R_3 \leftarrow R_3 + 9R_2$:

$$M_4 = \begin{bmatrix} 1 & 2 & 2 & -2 \\ 0 & 1 & 4 & -17 \\ 0 & 0 & 27 & -135 \end{bmatrix}$$

**EB**, not EBT.

$R_3 \leftarrow \frac{1}{27}R_3$:

$$M_5 = \begin{bmatrix} 1 & 2 & 2 & -2 \\ 0 & 1 & 4 & -17 \\ 0 & 0 & 1 & -5 \end{bmatrix}$$

**EB**, not EBT.

$R_2 \leftarrow R_2 - 4R_3$, $R_1 \leftarrow R_1 - 2R_3$:

$$M_6 = \begin{bmatrix} 1 & 2 & 0 & 8 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & -5 \end{bmatrix}$$

**EB**, not EBT (the 2 above the leading 1 in column 2).

$R_1 \leftarrow R_1 - 2R_2$:

$$M_7 = \begin{bmatrix} 1 & 0 & 0 & 2 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & -5 \end{bmatrix}$$

**EBT**. The system has the unique solution $x = 2$, $y = 3$, $z = -5$.

### Part b

$$M_0 = \begin{bmatrix} 2 & 1 & 1 & 6 \\ 2 & 0 & 1 & 7 \\ 0 & 2 & 0 & -2 \end{bmatrix}$$

Not EB.

$R_2 \leftarrow R_2 - R_1$:

$$M_1 = \begin{bmatrix} 2 & 1 & 1 & 6 \\ 0 & -1 & 0 & 1 \\ 0 & 2 & 0 & -2 \end{bmatrix}$$

Not EB: rows 2 and 3 have leading entries in the same column.

$R_3 \leftarrow R_3 + 2R_2$:

$$M_2 = \begin{bmatrix} 2 & 1 & 1 & 6 \\ 0 & -1 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

**EB**, not EBT.

$R_2 \leftarrow -R_2$:

$$M_3 = \begin{bmatrix} 2 & 1 & 1 & 6 \\ 0 & 1 & 0 & -1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

**EB**, not EBT.

$R_1 \leftarrow R_1 - R_2$:

$$M_4 = \begin{bmatrix} 2 & 0 & 1 & 7 \\ 0 & 1 & 0 & -1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

**EB**, not EBT.

$R_1 \leftarrow \frac{1}{2}R_1$:

$$M_5 = \begin{bmatrix} 1 & 0 & \frac{1}{2} & \frac{7}{2} \\ 0 & 1 & 0 & -1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

**EBT**. Here $y = -1$ and $x = \frac{7}{2} - \frac{1}{2}z$ with $z$ free, so the solution set is infinite.

### Part c

$$M_0 = \begin{bmatrix} 6 & 2 & -1 & 7 \\ 1 & 0 & 3 & 10 \\ 2 & 0 & 6 & 15 \end{bmatrix}$$

Not EB.

$R_1 \leftrightarrow R_2$:

$$M_1 = \begin{bmatrix} 1 & 0 & 3 & 10 \\ 6 & 2 & -1 & 7 \\ 2 & 0 & 6 & 15 \end{bmatrix}$$

Not EB.

$R_2 \leftarrow R_2 - 6R_1$, $R_3 \leftarrow R_3 - 2R_1$:

$$M_2 = \begin{bmatrix} 1 & 0 & 3 & 10 \\ 0 & 2 & -19 & -53 \\ 0 & 0 & 0 & -5 \end{bmatrix}$$

**EB**, not EBT.

$R_2 \leftarrow \frac{1}{2}R_2$:

$$M_3 = \begin{bmatrix} 1 & 0 & 3 & 10 \\ 0 & 1 & -\frac{19}{2} & -\frac{53}{2} \\ 0 & 0 & 0 & -5 \end{bmatrix}$$

**EB**, not EBT.

The last row is $0 = -5$, a contradiction, so this system is inconsistent and has no solution. Scaling the last row by $-\frac{1}{5}$ would give $\begin{bmatrix} 0 & 0 & 0 & 1 \end{bmatrix}$, that is $0 = 1$.