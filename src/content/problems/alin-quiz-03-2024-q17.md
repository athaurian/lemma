---
id: "alin-quiz-03-2024-q17"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 17
question_label: "17"
points: 1
language: "id"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\mathbf{b}$'
  - key: 'b'
    text: '$A\mathbf{b}$'
  - key: 'c'
    text: 'Semua opsi lain BENAR'
  - key: 'd'
    text: '$A\mathbf{x}$'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

Jika diketahui sebuah SPL $A\mathbf{x} = \mathbf{b}$ bersifat konsisten, maka himpunan di bawah ini yang termasuk dalam subruang $\text{Coll}(A)$ adalah

a. $\mathbf{b}$

b. $A\mathbf{b}$

c. Semua opsi lain BENAR

d. $A\mathbf{x}$

## Hint

Consistency means $\mathbf{b}$ is a linear combination of the columns of $A$. What is $A\mathbf{v}$ for any vector $\mathbf{v}$?

## Solution

If $A\mathbf{x} = \mathbf{b}$ is consistent, then $\mathbf{b}$ equals $A\mathbf{x}$ for some $\mathbf{x}$, and $A\mathbf{x}$ is by definition a linear combination of the columns of $A$, so $\mathbf{b} \in \text{Coll}(A)$. For any vector $\mathbf{v}$, the product $A\mathbf{v}$ is also a linear combination of the columns of $A$, so $A\mathbf{b} \in \text{Coll}(A)$ and $A\mathbf{x} \in \text{Coll}(A)$. Every listed option lies in the column space, so c is correct.

## Rubric Notes

Official answer (verbatim): Semua opsi lain BENAR.