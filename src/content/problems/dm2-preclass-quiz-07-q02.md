---
id: "dm2-preclass-quiz-07-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 07 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-07"
question_number: 2
question_label: "2"
points: 25
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "R1 ∩ R2 = [[1,0,0,0,0],[1,0,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0]]"
  - "R1 ∪ complement(R2) = [[1,1,1,1,1],[1,1,1,1,1],[1,1,1,0,1],[1,1,1,1,1],[1,1,1,1,0]]"
  - "R1 ∘ R2 = [[1,0,0,1,0],[1,0,0,1,0],[0,1,1,0,1],[0,0,0,0,0],[0,1,0,0,0]]"
  - "R1 ⊕ complement(R2) = [[1,1,1,0,1],[1,0,0,1,1],[1,0,1,0,0],[1,1,1,1,0],[1,0,1,1,0]]"
  - "complement(R1) − R2^{-1} = [[0,0,1,0,1],[0,0,0,1,1],[1,0,0,1,0],[1,1,0,1,0],[1,0,1,1,0]]"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 07_ Attempt review.pdf (p. 4)"
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 07_ Attempt review.pdf (p. 5)"
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 07_ Attempt review.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 2 correct (25.00/25.00, overall grade 100.00/100.00)."
  - "Five matrix-completion parts, each a 5 × 5 grid of input boxes. The grids are represented by one [Blank] per part; the accepted matrices are recorded in Rubric Notes."
  - "The source draws every formula as vector outlines with no text layer. Formulas were transcribed from 300-400 DPI page renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Jika $R_1 = \{(1,1), (1,4), (2,1), (2,2), (2,3), (3,2), (3,3), (3,5), (4,5), (5,2)\}$ dan $R_2 = \{(1,1), (2,1), (3,3), (3,4), (5,5)\}$ merupakan relasi pada himpunan $A = \{1, 2, 3, 4, 5\}$ maka tentukan hasil dari operasi relasi berikut dengan melengkapi matriks representasi relasinya.

1. $R_1 \cap R_2$: matriks $5 \times 5$ [Blank]
2. $R_1 \cup \overline{R_2}$: matriks $5 \times 5$ [Blank]
3. $R_1 \circ R_2$: matriks $5 \times 5$ [Blank]
4. $R_1 \oplus \overline{R_2}$: matriks $5 \times 5$ [Blank]
5. $\overline{R_1} - R_2^{-1}$: matriks $5 \times 5$ [Blank]

## Hint

Write both relations as 0-1 matrices with row and column order $1, \dots, 5$. Then each operation is either entrywise or a boolean product:

- Intersection: entrywise product.
- Union: entrywise maximum.
- Symmetric difference: entrywise XOR.
- Complement: flip every bit.
- Inverse: transpose.
- Composition: boolean matrix product.

## Solution

With rows and columns ordered $1, 2, 3, 4, 5$:

$$M_1 = \begin{bmatrix} 1 & 0 & 0 & 1 & 0 \\ 1 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 \\ 0 & 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 & 0 \end{bmatrix}, \qquad M_2 = \begin{bmatrix} 1 & 0 & 0 & 0 & 0 \\ 1 & 0 & 0 & 0 & 0 \\ 0 & 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 1 \end{bmatrix}.$$

1. $R_1 \cap R_2$: entrywise AND,

$$M_1 \wedge M_2 = \begin{bmatrix} 1 & 0 & 0 & 0 & 0 \\ 1 & 0 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}.$$

2. $R_1 \cup \overline{R_2}$: entrywise OR with the complement of $M_2$. Only $(3,4)$ and $(5,5)$ are in $R_2$ but not in $R_1$, so exactly those two entries are 0,

$$\begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 0 & 1 \\ 1 & 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 & 0 \end{bmatrix}.$$

3. $R_1 \circ R_2$: $(x, z)$ is related when there exists $y$ with $(x, y) \in R_2$ and $(y, z) \in R_1$, the boolean product $M_2 \cdot M_1$. For example, row 3 uses $y = 3, 4$, giving $R_1$ rows 3 and 4, that is $\{2, 3, 5\} \cup \{5\}$,

$$\begin{bmatrix} 1 & 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 & 0 \\ 0 & 1 & 1 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & 0 \end{bmatrix}.$$

4. $R_1 \oplus \overline{R_2}$: entrywise XOR with the complement of $M_2$,

$$\begin{bmatrix} 1 & 1 & 1 & 0 & 1 \\ 1 & 0 & 0 & 1 & 1 \\ 1 & 0 & 1 & 0 & 0 \\ 1 & 1 & 1 & 1 & 0 \\ 1 & 0 & 1 & 1 & 0 \end{bmatrix}.$$

5. $\overline{R_1} - R_2^{-1}$: the complement of $M_1$ with the entries of $M_2^{-1} = M_2^{T}$ removed,

$$\begin{bmatrix} 0 & 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 1 & 1 \\ 1 & 0 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 & 0 \\ 1 & 0 & 1 & 1 & 0 \end{bmatrix}.$$

## Rubric Notes

Point weight printed in the source: 25.00, attempt scored 25.00/25.00 (Question 2, state Correct). Every cell of the five matrices was marked correct in the review.

Official matrices, in the printed order (rows 1 to 5):

1. $R_1 \cap R_2$:

$$\begin{bmatrix} 1 & 0 & 0 & 0 & 0 \\ 1 & 0 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

2. $R_1 \cup \overline{R_2}$:

$$\begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 0 & 1 \\ 1 & 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 & 0 \end{bmatrix}$$

3. $R_1 \circ R_2$:

$$\begin{bmatrix} 1 & 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 & 0 \\ 0 & 1 & 1 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & 0 \end{bmatrix}$$

4. $R_1 \oplus \overline{R_2}$:

$$\begin{bmatrix} 1 & 1 & 1 & 0 & 1 \\ 1 & 0 & 0 & 1 & 1 \\ 1 & 0 & 1 & 0 & 0 \\ 1 & 1 & 1 & 1 & 0 \\ 1 & 0 & 1 & 1 & 0 \end{bmatrix}$$

5. $\overline{R_1} - R_2^{-1}$:

$$\begin{bmatrix} 0 & 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 1 & 1 \\ 1 & 0 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 & 0 \\ 1 & 0 & 1 & 1 & 0 \end{bmatrix}$$

All five matrices were recomputed from the two relation sets with Python and match the review.
