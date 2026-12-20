---
id: "alin-quiz-npc-pr-1-13092017-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 2
question_label: "A.2"
points: 3
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\begin{bmatrix} 1 & 3 & 3 \\ 0 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$'
  - key: 'b'
    text: '$\begin{bmatrix} 1 & 3 & 5 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$'
  - key: 'c'
    text: '$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$'
  - key: 'd'
    text: '$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$'
  - key: 'e'
    text: '$\begin{bmatrix} 1 & 3 & 3 & 4 \\ 0 & 1 & 1 & 2 \\ 0 & 0 & 1 & 1 \end{bmatrix}$'
correct_choice:
  - 'b'
  - 'e'
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-1-13092017-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

2. [3] Tentukan matriks yang berbentuk eselon baris (EB) tetapi bukan EBT.

a. $\begin{bmatrix} 1 & 3 & 3 \\ 0 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$

b. $\begin{bmatrix} 1 & 3 & 5 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$

c. $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$

d. $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$

e. $\begin{bmatrix} 1 & 3 & 3 & 4 \\ 0 & 1 & 1 & 2 \\ 0 & 0 & 1 & 1 \end{bmatrix}$

## Hint

EB (row echelon form) only requires zero rows at the bottom and leading entries moving strictly right. EBT (reduced row echelon form) additionally requires every leading 1 to be the only nonzero entry of its column.

## Solution

Check each matrix against the two definitions.

- a: not EB. Rows 2 and 3 both have their leading entry in column 2, so the leading entries do not move strictly right.
- b: EB. It is not EBT because column 2 has a $3$ above the leading $1$, and column 3 has $5$ and $1$ above the leading $1$.
- c: the identity, so it is both EB and EBT.
- d: EB, and also EBT. The leading $1$s are in columns 1 and 2, each alone in its column.
- e: EB. It is not EBT because column 2 has a $3$ above the leading $1$, and column 4 has $4$ and $2$ above the leading $1$.

Hence b and e are EB but not EBT.