---
id: "alin-quiz-03-2024-q18"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 18
question_label: "18"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$(\text{Coll}(A))^{\perp} = \text{Row}(A)$'
  - key: 'b'
    text: '$(\text{Coll}(A))^{\perp} = \text{Null}(A^T)$'
  - key: 'c'
    text: '$(\text{Coll}(A))^{\perp} = \text{Row}(A^T)$'
  - key: 'd'
    text: '$(\text{Coll}(A))^{\perp} = \text{Null}(A)$'
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

Berikut ini hubungan antara dua subruang saling orthogonal komplemen

a. $(\text{Coll}(A))^{\perp} = \text{Row}(A)$

b. $(\text{Coll}(A))^{\perp} = \text{Null}(A^T)$

c. $(\text{Coll}(A))^{\perp} = \text{Row}(A^T)$

d. $(\text{Coll}(A))^{\perp} = \text{Null}(A)$

## Hint

$\mathbf{x}$ is orthogonal to the column space when it is orthogonal to every column of $A$. Write that condition as a matrix equation.

## Solution

For $\mathbf{x} \in R^m$, $\mathbf{x} \perp \text{Coll}(A)$ means $\mathbf{x} \cdot A\mathbf{u} = 0$ for every $\mathbf{u}$, equivalently $A^T\mathbf{x} = \mathbf{0}$. That is exactly $\mathbf{x} \in \text{Null}(A^T)$. Hence $(\text{Coll}(A))^{\perp} = \text{Null}(A^T)$, option b.

The other options mix up spaces of different dimension: $\text{Row}(A) = \text{Coll}(A^T)$ generally differs from $\text{Coll}(A)^{\perp}$ as a subspace, and $\text{Null}(A)$ lives in $R^n$ while $\text{Coll}(A)^{\perp} \subseteq R^m$.

## Rubric Notes

Official answer (verbatim): $(\text{Coll}(A))^{\perp} = \text{Null}(A^T)$.