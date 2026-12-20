---
id: "alin-uas-pilgan-uas-alin-20-21-1-q11"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 11
question_label: "11"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Untuk setiap skalar $k$, $(k\mathbf{v} - \operatorname{proy}_W \mathbf{v})$ orthogonal dengan $W$'
  - key: "b"
    text: 'Jika $\mathbf{v} \in W$, maka $\operatorname{proy}_W \mathbf{v} - \mathbf{v} = \mathbf{0}$'
  - key: "c"
    text: 'Proyeksi orthogonal $\mathbf{v}$ pada $W$ berada di $W^\perp$ ($\operatorname{proy}_W \mathbf{v} \in W^\perp$)'
  - key: "d"
    text: 'Jika $\operatorname{proy}_W \mathbf{v} - \mathbf{v} = \mathbf{0}$, maka $\mathbf{v} = \mathbf{0}$'
correct_choice:
  - "d"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Three options are wrong as printed (a, c, d). D is recorded because it needs no typo repair to be false.'
---

## Problem

Diberikan subruang $W$ dari ruang vektor $V$ dan $\mathbf{v} \in V$. Berikut ini pernyataan yang SALAH adalah...

## Hint

The projection theorem gives $\mathbf{v} - \operatorname{proy}_W \mathbf{v} \in W^\perp$ and $\operatorname{proy}_W \mathbf{v} \in W$. Test each claim with a vector already in $W$.

## Solution

Write $\mathbf{v} = \mathbf{w} + \mathbf{w}^\perp$ with $\mathbf{w} = \operatorname{proy}_W\mathbf{v} \in W$ and $\mathbf{w}^\perp \in W^\perp$.

- **a** is false for general $k$: $k\mathbf{v} - \mathbf{w} = k\mathbf{w}^\perp + (k-1)\mathbf{w}$, and $(k-1)\mathbf{w} \in W$ is not orthogonal to $W$ unless $k = 1$ or $\mathbf{w} = \mathbf{0}$.
- **b** is true: if $\mathbf{v} \in W$ then $\operatorname{proy}_W\mathbf{v} = \mathbf{v}$.
- **c** is false: by definition $\operatorname{proy}_W\mathbf{v} \in W$, not in $W^\perp$.
- **d** is false: $\operatorname{proy}_W\mathbf{v} = \mathbf{v}$ holds for every $\mathbf{v} \in W$, and any nonzero $\mathbf{v} \in W$ is a counterexample.

Among the options, **d** is the clearest error with no typo excuse: it fails for every nonzero vector already in $W$. Options a and c are also wrong as printed (a would be true with $k = 1$, c if $W$ and $W^\perp$ were swapped).
