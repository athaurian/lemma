---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q86"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 26
question_label: "26"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Nilai eigen bisa bernilai pecahan'
  - key: "b"
    text: 'Setiap nilai eigen bersesuaian dengan satu vektor eigen'
  - key: "c"
    text: 'Nilai eigen bisa berupa bilangan kompleks'
  - key: "d"
    text: '$A$ memiliki paling banyak $n$ nilai eigen berbeda'
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 28)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: b is selected and highlighted."
---

## Problem

Berikut ini kalimat mengenai nilai eigen $A_{n \times n}$ yang SALAH adalah...

a. Nilai eigen bisa bernilai pecahan

b. Setiap nilai eigen bersesuaian dengan satu vektor eigen

c. Nilai eigen bisa berupa bilangan kompleks

d. $A$ memiliki paling banyak $n$ nilai eigen berbeda

## Hint

If $\mathbf{x}$ is an eigenvector, what about $2\mathbf{x}$?

## Solution

- b. is false: an eigenvector $\mathbf{x}$ for $\lambda$ gives infinitely many eigenvectors $c\mathbf{x}$ with $c \neq 0$, and the eigenspace may have dimension larger than 1.
- a. is true: for example $\begin{pmatrix} 0 & 1/2 \\ 1/2 & 0 \end{pmatrix}$ has eigenvalues $\pm 1/2$.
- c. is true: a real rotation can have eigenvalues $\pm i$.
- d. is true: the characteristic polynomial has degree $n$, so there are at most $n$ distinct eigenvalues.

The answer is **b**.
