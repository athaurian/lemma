---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q110"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 50
question_label: "50"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Ruang eigen $E_{2} = R^{2}$'
  - key: "b"
    text: 'Multiplisitas geometri untuk nilai eigen 2 adalah 1'
  - key: "c"
    text: 'Nilai eigen$(T) = 2$'
  - key: "d"
    text: '$\operatorname{Range}(T) = R^{2}$'
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: a is selected."
---

## Problem

Berikut ini merupakan sifat dari operator linear delatasi dengan faktor 2 di $R^{2}$, **kecuali**...

a. Ruang eigen $E_{2} = R^{2}$

b. Multiplisitas geometri untuk nilai eigen 2 adalah 1

c. Nilai eigen$(T) = 2$

d. $\operatorname{Range}(T) = R^{2}$

## Hint

Dilation with factor 2 is $T(\mathbf{x}) = 2\mathbf{x}$, which stretches every direction by the same amount.

## Solution

$T = 2I$ on $R^{2}$.

- c. The only eigenvalue is $2$.
- a. $E_{2} = \operatorname{Null}(2I - 2I) = R^{2}$.
- d. $T$ is invertible, so $\operatorname{Range}(T) = R^{2}$.
- b. is the exception: $\dim E_{2} = 2$, so the geometric multiplicity is $2$, not $1$.

The answer is **b**.
