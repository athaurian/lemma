---
id: "alin-npc-lk-07-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-07"
question_number: 8
question_label: "B2"
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK7 (tidak wajib dikumpulkan)/LK07_TL_Des2025.pdf (p. 8)"
has_diagram: false
---

## Problem

2. Ruang kolom $Coll(A)$ sama dengan $Range$ transformasi linear $T(\boldsymbol{x}) = A\boldsymbol{x}$

Benar/Salah

Alasan/penjelasan:

## Hint

Write both sets as sets of linear combinations of the columns of $A$.

## Solution

**Benar.** By definition,
$$Range(T) = \{T(\boldsymbol{x}) : \boldsymbol{x} \in \mathbb{R}^{n}\} = \{A\boldsymbol{x} : \boldsymbol{x} \in \mathbb{R}^{n}\}.$$
If $A = [\boldsymbol{a}_{1}\ \cdots\ \boldsymbol{a}_{n}]$ and $\boldsymbol{x} = (x_{1}, \dots, x_{n})^{T}$, then $A\boldsymbol{x} = x_{1}\boldsymbol{a}_{1} + \cdots + x_{n}\boldsymbol{a}_{n}$. So $Range(T)$ is exactly the set of all linear combinations of the columns of $A$, which is the column space $Coll(A)$.