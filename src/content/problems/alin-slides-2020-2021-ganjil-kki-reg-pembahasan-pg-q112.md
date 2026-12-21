---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q112"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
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
    text: '$(-T_{1}) \circ (kT_{2}) = -k[T_{1} \circ T_{2}]$'
  - key: "b"
    text: '$(T_{1} \circ T_{2})(\mathbf{x}) = T_{1}(T_{2}(\mathbf{x}))$'
  - key: "c"
    text: '$[T_{1} \circ T_{2}] = [T_{2}][T_{1}]$'
  - key: "d"
    text: 'Jika $T_{1}$ dan $T_{2}$ injektif (transformasi satu-satu) maka $\operatorname{Kernel}(T_{2} \circ T_{1}) = \{\mathbf{0}\}$'
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 37)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: c is selected and highlighted."
---

## Problem

Berikut ini yang merupakan sifat komposisi operator linear $T_{1}$ dan $T_{2}$ di ruang Euclid, **kecuali**...

a. $(-T_{1}) \circ (kT_{2}) = -k[T_{1} \circ T_{2}]$

b. $(T_{1} \circ T_{2})(\mathbf{x}) = T_{1}(T_{2}(\mathbf{x}))$

c. $[T_{1} \circ T_{2}] = [T_{2}][T_{1}]$

d. Jika $T_{1}$ dan $T_{2}$ injektif (transformasi satu-satu) maka $\operatorname{Kernel}(T_{2} \circ T_{1}) = \{\mathbf{0}\}$

## Hint

Test with the matrices of two simple operators, remembering how a matrix acts on a column vector.

## Solution

- b. is the definition of composition.
- a. is linearity in each factor: $(-T_{1}) \circ (kT_{2})(\mathbf{x}) = -T_{1}(kT_{2}\mathbf{x}) = -k(T_{1} \circ T_{2})(\mathbf{x})$.
- d. is true: a composition of injective maps is injective, so its kernel is $\{\mathbf{0}\}$.
- c. is false in general: for column vectors, $[T_{1} \circ T_{2}] = [T_{1}][T_{2}]$. With $[T_{1}] = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ and $[T_{2}] = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$, $[T_{1}][T_{2}] = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ but $[T_{2}][T_{1}] = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$.

The answer is **c**.
