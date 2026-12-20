---
id: "alin-uts-2024-q08"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "Benar"
    text: "Benar"
  - key: "Salah"
    text: "Salah"
correct_choice: "Benar"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 19-21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The statement is about the zero subspace {0} of some vector space."
---

## Problem

(Benar/Salah) $\{0\}$ mempunyai basis

## Hint

The zero subspace has dimension $0$. What is the only spanning set with no elements?

## Solution

**Benar.**

The zero subspace $\{0\}$ has the empty set $\varnothing$ as a basis:

- $\varnothing$ spans $\{0\}$, because the only linear combination of no vectors is the empty sum, defined as $0$.
- $\varnothing$ is linearly independent vacuously, since there is no vector in it to appear in a nontrivial relation.

Hence $\{0\}$ has a basis (and $\dim\{0\} = 0$). Note that $\{0\}$ itself is not a basis, since it is linearly dependent.