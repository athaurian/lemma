---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q17"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 17
question_label: "17"
points: 1
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$A^{-1}$ orthogonal'
  - key: "b"
    text: '$A^{T}$ orthogonal'
  - key: "c"
    text: '$\det(2A) = 2^{n}\det(A)$'
  - key: "d"
    text: '$\operatorname{Null}(A) = R^{n}$'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

This is NOT a property of orthogonal matrix $A_{n \times n}$ ...

a. $A^{-1}$ orthogonal

b. $A^{T}$ orthogonal

c. $\det(2A) = 2^{n}\det(A)$

d. $\operatorname{Null}(A) = R^{n}$

## Hint

An orthogonal matrix is invertible, with $A^{-1} = A^{T}$, so its null space is the smallest possible.

## Solution

An orthogonal matrix satisfies $A^{-1} = A^{T}$ and $A^{T}A = I$, so $A$ is invertible and $\operatorname{Null}(A) = \{0\}$, never $R^{n}$ (for $n \ge 1$). Hence d is not a property.

The others are true: $A^{-1} = A^{T}$ is orthogonal, $A^{T}$ is orthogonal, and $\det(2A) = 2^{n}\det(A)$ holds for every $n \times n$ matrix by multilinearity of the determinant.

The answer is **d**.

## Rubric Notes

Moodle review: Question 17, Correct, Mark 1.00 out of 1.00. Accepted answer: $\operatorname{Null}(A) = R^{n}$. The discussion crosses it out and writes $\{0\}$.
