---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q47"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 47
question_label: "47"
points: 1
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$T$ is one-to-one'
  - key: "b"
    text: '$\operatorname{Kernel}(T) = \{\mathbf{0}\}$, $\mathbf{0}$ is a matrix of size $n \times n$.'
  - key: "c"
    text: '$\operatorname{Rank}(T) = m$'
  - key: "d"
    text: '$T$ has an inverse'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "The option prints Rank(T) = m although the problem only introduces the size n x n. The rank of T as a map on n x n matrices is n^2, so the option is wrong whatever m denotes."
---

## Problem

Given function $T$ in the set of all matrices of size $n \times n$ that maps a matrix to its transpose, $T : M \longrightarrow M$ defined as $T(A) = A^{T}$. This is **not** a property of $T$:

a. $T$ is one-to-one

b. $\operatorname{Kernel}(T) = \{\mathbf{0}\}$, $\mathbf{0}$ is a matrix of size $n \times n$.

c. $\operatorname{Rank}(T) = m$

d. $T$ has an inverse

## Hint

Transposition is its own inverse. Count the dimension of the space of $n \times n$ matrices.

## Solution

- a. is true: $T(A) = T(B)$ gives $A^{T} = B^{T}$, hence $A = B$.
- b. is true: $A^{T} = \mathbf{0}$ forces $A = \mathbf{0}$.
- d. is true: $T \circ T$ is the identity, so $T$ is its own inverse.
- c. is false: the space of $n \times n$ matrices has dimension $n^{2}$ and $T$ is invertible, so $\operatorname{Rank}(T) = n^{2}$, not $m$.

The answer is **c**.

## Rubric Notes

Moodle review: Question 47, Correct, Mark 1.00 out of 1.00. Accepted answer: $\operatorname{Rank}(T) = m$.
