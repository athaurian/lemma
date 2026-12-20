---
id: "alin-worksheet-npc-asistensi-prauas-q03"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi PraUAS Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-prauas"
question_number: 3
question_label: "Slide 6"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$A$ dapat didiagonalkan'
  - key: "b"
    text: 'Jika $A$ adalah matriks standar transformasi linear $T$, maka $T$ isomorfisma'
  - key: "c"
    text: '$(\text{Coll}(A))^{\perp} = \{\mathbf{0}\}$'
  - key: "d"
    text: '$A$ mempunyai nilai eigen selain 0'
correct_choice: "a"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi PraUAS.pdf (pp. 6-7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Canva slide deck with the official answer printed on the following slide. The deck itself is the answer key, and no separate rubric file exists."
  - "Academic year and term are not printed on the slides. They are taken from the archive folder 'Asistensi 2024／2025 Genap'."
---

## Problem

Berikut ini kalimat yang ekuivalen dengan $A$ mempunyai inverse, kecuali...

a. $A$ dapat didiagonalkan

b. Jika $A$ adalah matriks standar transformasi linear $T$, maka $T$ isomorfisma

c. $(\text{Coll}(A))^{\perp} = \{\mathbf{0}\}$

d. $A$ mempunyai nilai eigen selain 0

## Hint

For an invertible $n \times n$ matrix, list the statements equivalent to having full rank. Diagonalizability is not one of them.

## Solution

**Answer: a.** The following are equivalent for an $n \times n$ matrix $A$:

- $A$ is invertible
- $\det(A) \neq 0$
- $\text{Null}(A) = \{0\}$
- the columns of $A$ are linearly independent (they form a basis of $\mathbb{R}^n$)
- $\text{Coll}(A) = \mathbb{R}^n$
- $A^T$ is invertible
- $0$ is not an eigenvalue of $A$
- the standard map $T(x) = Ax$ is bijective (an isomorphism)

Checking the options:

- a: not equivalent. $A = \text{diag}(1,0)$ is diagonalizable but not invertible, and the shear $A(x,y) = (x+y, y)$ is invertible but not diagonalizable.
- b: equivalent. If $T(x) = Ax$ and $A$ is invertible, then $T$ is bijective, so it is an isomorphism.
- c: equivalent. When $A$ is invertible, $\text{Coll}(A) = \mathbb{R}^n$, whose orthogonal complement is $\{\mathbf{0}\}$.
- d: equivalent. $A$ is invertible exactly when $\det(A) \neq 0$, that is, when $0$ is not a root of the characteristic polynomial. Over $\mathbb{C}$, $A$ has at least one eigenvalue, so it has one different from $0$.

## Rubric Notes

Official answer printed on p. 7: A dapat didiagonalkan.
