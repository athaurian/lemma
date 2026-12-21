---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q46"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 46
question_label: "46"
points: 1
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$(T_{1} \circ T_{2})(\mathbf{x}) = T_{1}(T_{2}(\mathbf{x}))$'
  - key: "b"
    text: '$(-T_{1}) \circ (kT_{2}) = -k[T_{1} \circ T_{2}]$'
  - key: "c"
    text: 'If $T_{1}$ and $T_{2}$ are injective (one-to-one) then $\operatorname{Kernel}(T_{2} \circ T_{1}) = \{\mathbf{0}\}$'
  - key: "d"
    text: '$[T_{1} \circ T_{2}] = [T_{2}][T_{1}]$'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

These are properties of the composition of two linear operator $T_{1}$ and $T_{2}$ in Euclidean space, **except**...

a. $(T_{1} \circ T_{2})(\mathbf{x}) = T_{1}(T_{2}(\mathbf{x}))$

b. $(-T_{1}) \circ (kT_{2}) = -k[T_{1} \circ T_{2}]$

c. If $T_{1}$ and $T_{2}$ are injective (one-to-one) then $\operatorname{Kernel}(T_{2} \circ T_{1}) = \{\mathbf{0}\}$

d. $[T_{1} \circ T_{2}] = [T_{2}][T_{1}]$

## Hint

Test with the matrices of two simple operators, remembering how a matrix acts on a column vector.

## Solution

- a. is the definition of composition.
- b. is linearity in each factor: $(-T_{1}) \circ (kT_{2})(\mathbf{x}) = -T_{1}(k\,T_{2}\mathbf{x}) = -k(T_{1} \circ T_{2})(\mathbf{x})$.
- c. is true: a composition of injective maps is injective, so its kernel is $\{\mathbf{0}\}$.
- d. is false in general: for column vectors, $[T_{1} \circ T_{2}] = [T_{1}][T_{2}]$. For example, with $[T_{1}] = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ and $[T_{2}] = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$, $[T_{1}][T_{2}] = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ but $[T_{2}][T_{1}] = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$.

The answer is **d**.

## Rubric Notes

Moodle review: Question 46, Correct, Mark 1.00 out of 1.00. Accepted answer: $[T_{1} \circ T_{2}] = [T_{2}][T_{1}]$, with the handwritten note $[T_{2} \circ T_{1}]$ under it.
