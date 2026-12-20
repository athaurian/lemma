---
id: "alin-quiz-03-2024-q40"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 40
question_label: "40"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\{(3, -2, -1), (0, 0, 2)\}$'
  - key: 'b'
    text: '$\{(0, 1, 0), (-1, 2, 0)\}$'
  - key: 'c'
    text: '$\{(2, 0, 0), (0, 2, 0)\}$'
  - key: 'd'
    text: '$\{(1, 0, -1), (0, 1, 2)\}$'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 2)"
has_diagram: false
---

## Problem

$A = \begin{pmatrix} 3 & 0 & -3 \\ -2 & 0 & 2 \\ -1 & 4 & 9 \end{pmatrix}$ mempunyai bentuk $\text{EBT}(A) = \begin{pmatrix} 1 & 0 & -1 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{pmatrix}$, maka salah satu basis $\text{Coll}(A)$ adalah

a. $\{(3, -2, -1), (0, 0, 2)\}$

b. $\{(0, 1, 0), (-1, 2, 0)\}$

c. $\{(2, 0, 0), (0, 2, 0)\}$

d. $\{(1, 0, -1), (0, 1, 2)\}$

## Hint

The pivot columns of the echelon form tell you which columns of $A$ form a basis. Check the proposed vectors against the actual columns of $A$.

## Solution

The echelon form has pivots in columns 1 and 2, so the first two columns of $A$, $(3,-2,-1)$ and $(0,0,4)$, form a basis of $\text{Coll}(A)$. Option a replaces the second vector by $(0,0,2) = \tfrac{1}{2}(0,0,4)$, a nonzero scalar multiple, so $\{(3,-2,-1), (0,0,2)\}$ is also a basis of the same two-dimensional space. Option d is a basis of the column space of $\text{EBT}(A)$, not of $A$, and options b and c are not in the column space of $A$ (for instance $(2,0,0)$ is not a combination of the columns of $A$: solving $A\mathbf{c} = (2,0,0)$ fails).

## Rubric Notes

Official answer (verbatim): $\{(3, -2, -1), (0, 0, 2)\}$.