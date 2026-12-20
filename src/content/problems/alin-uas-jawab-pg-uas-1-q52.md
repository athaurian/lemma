---
id: "alin-uas-jawab-pg-uas-1-q52"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 52
question_label: "52"
points: 1
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$(-T_1) \\circ (kT_2) = -k[T_1 \\circ T_2]$"
  - key: "b"
    text: "$(T_1 \\circ T_2)(\\mathbf{x}) = T_1(T_2(\\mathbf{x}))$"
  - key: "c"
    text: "$[T_1 \\circ T_2] = [T_2][T_1]$"
  - key: "d"
    text: "Jika $T_1$ dan $T_2$ injektif (transformasi satu-satu) maka $\\operatorname{Kernel}(T_2 \\circ T_1) = \\{\\mathbf{0}\\}$"
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 17)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 17)"
has_diagram: false
---

## Problem

Berikut ini yang merupakan sifat komposisi operator linear $T_1$ dan $T_2$ di ruang Euclid, **kecuali**...

a. $(-T_1) \circ (kT_2) = -k[T_1 \circ T_2]$

b. $(T_1 \circ T_2)(\mathbf{x}) = T_1(T_2(\mathbf{x}))$

c. $[T_1 \circ T_2] = [T_2][T_1]$

d. Jika $T_1$ dan $T_2$ injektif (transformasi satu-satu) maka $\operatorname{Kernel}(T_2 \circ T_1) = \{\mathbf{0}\}$

## Hint

The matrix of a composition is the product of the matrices in the same order as the composition.

## Solution

The answer is **c**. For $T_1, T_2 : R^n \to R^n$,

$$[(T_1 \circ T_2)(\mathbf{x})] = [T_1(T_2(\mathbf{x}))] = [T_1][T_2]\mathbf{x},$$

so $[T_1 \circ T_2] = [T_1][T_2]$, not $[T_2][T_1]$ (matrix multiplication is not commutative). Statement b is the definition of composition, a holds since $(-T_1) \circ (kT_2) = -k\,(T_1 \circ T_2)$, and d holds because a composition of injective maps is injective.

## Rubric Notes

Source markings: **c** is highlighted and also saved.
