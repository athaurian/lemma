---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q02"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 2
question_label: "2"
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
---

## Problem

Diketahui bahwa matriks $A$ dan $B$ ekuivalen baris. Tentukan basis ruang baris, ruang kolom dan ruang null matriks $A$. Tentukan rank dan nulitas $A$.

$$A = \begin{bmatrix} -2 & 4 & -2 & -4 \\ 2 & -6 & -3 & 1 \\ -3 & 8 & 2 & -3 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 0 & 6 & 5 \\ 0 & 2 & 5 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

## Hint

Row-equivalent matrices share their row space and null space. For the column space, find the pivot columns of $B$ and take the matching columns of $A$.

## Solution

Row equivalence means $A$ and $B$ have the same row space and the same null space. $B$ is already in row echelon form with pivots in columns 1 and 2.

**Row space.** A basis is given by the nonzero rows of $B$:

$$\{(1, 0, 6, 5),\ (0, 2, 5, 3)\}.$$

Scaling the second vector gives the equivalent basis $\{(1, 0, 6, 5),\ (0, 1, \tfrac{5}{2}, \tfrac{3}{2})\}$.

**Column space.** The pivot columns of $B$ are columns 1 and 2, so the corresponding columns of $A$ form a basis of $\operatorname{Col}(A)$:

$$\left\{ \begin{bmatrix} -2 \\ 2 \\ -3 \end{bmatrix}, \begin{bmatrix} 4 \\ -6 \\ 8 \end{bmatrix} \right\}.$$

**Null space.** Solve $B\mathbf{x} = \mathbf{0}$:

$$x_1 + 6x_3 + 5x_4 = 0, \qquad 2x_2 + 5x_3 + 3x_4 = 0,$$

so $x_1 = -6x_3 - 5x_4$ and $x_2 = -\tfrac{5}{2}x_3 - \tfrac{3}{2}x_4$. Taking $(x_3, x_4) = (2, 0)$ and $(0, 2)$ gives a basis:

$$\left\{ \begin{bmatrix} -12 \\ -5 \\ 2 \\ 0 \end{bmatrix}, \begin{bmatrix} -10 \\ -3 \\ 0 \\ 2 \end{bmatrix} \right\}.$$

**Rank and nullity.** $A$ has two pivots, so $\operatorname{rank}(A) = 2$, and with four columns $\operatorname{nullity}(A) = 4 - 2 = 2$.