---
id: "alin-quiz-03-2024-q39"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 39
question_label: "39"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\text{Null}(A)$'
  - key: 'b'
    text: '$\text{Coll}(A)$'
  - key: 'c'
    text: '$R^q$'
  - key: 'd'
    text: '$\text{Row}(A)$'
  - key: 'e'
    text: '$\{\mathbf{0}\}$'
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 2)"
has_diagram: false
---

## Problem

Diberikan $A$ berordo $p \times q$, maka berikut ini subruang $R^q$, kecuali

a. $\text{Null}(A)$

b. $\text{Coll}(A)$

c. $R^q$

d. $\text{Row}(A)$

e. $\{\mathbf{0}\}$

## Hint

Rows and columns of $A$ live in different Euclidean spaces. Which one is which?

## Solution

$A$ maps $R^q \to R^p$. The null space is a subspace of $R^q$, the row space is a subspace of $R^q$, and $R^q$ and $\{\mathbf{0}\}$ are subspaces of $R^q$ as well. The column space, however, consists of linear combinations of the columns of $A$, each with $p$ entries, so $\text{Coll}(A) \subseteq R^p$, not $R^q$ in general. Option b is the exception.

## Rubric Notes

Official answer (verbatim): $\text{Coll}(A)$.