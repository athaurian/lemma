---
id: "alin-uas-pilgan-uas-alin-20-21-1-q52"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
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
    text: '$(-T_1) \circ (kT_2) = -k[T_1 \circ T_2]$'
  - key: "b"
    text: '$(T_1 \circ T_2)(\mathbf{x}) = T_1(T_2(\mathbf{x}))$'
  - key: "c"
    text: '$[T_1 \circ T_2] = [T_2][T_1]$'
  - key: "d"
    text: 'Jika $T_1$ dan $T_2$ injektif (transformasi satu-satu) maka $\operatorname{Kernel}(T_2 \circ T_1) = \{0\}$'
correct_choice:
  - "c"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini yang merupakan sifat komposisi operator linear $T_1$ dan $T_2$ di ruang Euclid, **kecuali**...

## Hint

Apply the composition to a vector: the rightmost map acts first, and so does the rightmost matrix factor.

## Solution

- **a** is a property: both sides equal $-k\,(T_1 \circ T_2)$.
- **b** is a property: it is the definition of composition.
- **c** is false in general: $[T_1 \circ T_2] = [T_1][T_2]$, since for $\mathbf{y} = [T_2]\mathbf{x}$ we get $[T_1]\mathbf{y} = [T_1][T_2]\mathbf{x}$. The product $[T_2][T_1]$ corresponds to $T_2 \circ T_1$, which differs whenever the maps do not commute.
- **d** is a property: if $T_1, T_2$ are injective, then $(T_2 \circ T_1)(\mathbf{x}) = \mathbf{0}$ forces $T_1(\mathbf{x}) = \mathbf{0}$ and then $\mathbf{x} = \mathbf{0}$.

The answer is **c**.
