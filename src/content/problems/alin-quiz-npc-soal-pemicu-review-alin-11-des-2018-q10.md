---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q10"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 10
question_label: "10"
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
  - "The source prints 'B = {a. b, c}' with a period after a; the statement keeps it verbatim."
---

## Problem

Tunjukkan bahwa $B = \{\mathbf{a}. \mathbf{b}, \mathbf{c}\}$ adalah basis $\mathbb{R}^3$. Diberikan $\mathbf{x}$, nyatakanlah $[\mathbf{x}]_B$.

$$\vec{a} = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \quad \vec{b} = \begin{bmatrix} -3 \\ 4 \\ 0 \end{bmatrix}, \quad \vec{c} = \begin{bmatrix} 3 \\ -6 \\ 3 \end{bmatrix}, \quad \vec{x} = \begin{bmatrix} -8 \\ 2 \\ 3 \end{bmatrix}.$$

## Hint

Three vectors in $\mathbb{R}^3$ form a basis when the matrix with them as columns is invertible. Then solve $[\mathbf{a}\ \mathbf{b}\ \mathbf{c}][\mathbf{x}]_B = \mathbf{x}$.

## Solution

Let $M = [\mathbf{a}\ \mathbf{b}\ \mathbf{c}]$. Since

$$M = \begin{bmatrix} 1 & -3 & 3 \\ 0 & 4 & -6 \\ 0 & 0 & 3 \end{bmatrix}$$

is upper triangular, $\det M = 1 \cdot 4 \cdot 3 = 12 \neq 0$. So the columns of $M$ are linearly independent, and three linearly independent vectors in $\mathbb{R}^3$ form a basis.

Now solve $M[\mathbf{x}]_B = \mathbf{x}$, writing $[\mathbf{x}]_B = (\alpha, \beta, \gamma)^T$:

$$\alpha\mathbf{a} + \beta\mathbf{b} + \gamma\mathbf{c} = \mathbf{x}.$$

Coordinate by coordinate:

- third: $3\gamma = 3$, so $\gamma = 1$.
- second: $4\beta - 6\gamma = 2$, so $4\beta = 8$ and $\beta = 2$.
- first: $\alpha - 3\beta + 3\gamma = -8$, so $\alpha - 6 + 3 = -8$ and $\alpha = -5$.

Hence

$$[\mathbf{x}]_B = \begin{bmatrix} -5 \\ 2 \\ 1 \end{bmatrix}.$$

Check: $-5\mathbf{a} + 2\mathbf{b} + \mathbf{c} = (-5,0,0) + (-6,8,0) + (3,-6,3) = (-8,2,3) = \mathbf{x}$.