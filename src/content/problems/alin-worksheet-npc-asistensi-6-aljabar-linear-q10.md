---
id: "alin-worksheet-npc-asistensi-6-aljabar-linear-q10"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 6 Aljabar Linear (30 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-6-aljabar-linear"
question_number: 10
question_label: "Slide 23"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: "1"
    text: '$\operatorname{Rank}(A) = 2$ and $\operatorname{Nullity}(A) = 2$'
  - key: "2"
    text: '$\operatorname{Rank}(A) = 1$ and $\operatorname{Nullity}(A) = 3$'
  - key: "3"
    text: '$\operatorname{Rank}(A) = 0$ and $\operatorname{Nullity}(A) = 3$'
  - key: "4"
    text: '$\operatorname{Rank}(A) = 3$ and $\operatorname{Nullity}(A) = 1$'
correct_choice: "1"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-6-aljabar-linear-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 6 Aljabar Linear.pdf (p. 23)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The matrix A is embedded as an image in the slide and was read from a 180 dpi render. Slides 23 and 24 repeat the question, with option 1 highlighted on slide 24."
---

## Problem

Given $A = \begin{bmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 4 & 0 & 0 & 0 \end{bmatrix}$, the CORRECT statement is…

1. $\operatorname{Rank}(A) = 2$ and $\operatorname{Nullity}(A) = 2$

2. $\operatorname{Rank}(A) = 1$ and $\operatorname{Nullity}(A) = 3$

3. $\operatorname{Rank}(A) = 0$ and $\operatorname{Nullity}(A) = 3$

4. $\operatorname{Rank}(A) = 3$ and $\operatorname{Nullity}(A) = 1$

## Hint

Row reduce the matrix and count the nonzero rows. The nullity follows from the number of columns.

## Solution

Start from

$$A = \begin{bmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 4 & 0 & 0 & 0 \end{bmatrix}.$$

Replace $R_3$ by $R_3 - 2R_1$:

$$\begin{bmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 0 & -4 & -4 & -4 \end{bmatrix}.$$

Then replace $R_3$ by $R_3 + 2R_2$:

$$\begin{bmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

The first two rows are nonzero and are not multiples of each other, so $\operatorname{Rank}(A) = 2$. Since $A$ is $3 \times 4$, the rank-nullity theorem gives

$$\operatorname{Nullity}(A) = 4 - 2 = 2.$$

Therefore option 1 is correct.