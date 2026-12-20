---
id: "alin-uts-2024-q13"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 13
question_label: "13"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "Benar"
    text: "Benar"
  - key: "Salah"
    text: "Salah"
correct_choice: "Salah"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 37-38)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Benar/Salah) Himpunan A terdiri dari vektor-vektor yang saling tegak lurus, maka A bebas linear

## Hint

The zero vector is orthogonal to every vector. Does orthogonality alone exclude a nontrivial linear relation?

## Solution

**Salah (false).**

It is true that a set of mutually orthogonal **nonzero** vectors is linearly independent. But the vectors are only required to be mutually orthogonal, and the zero vector is orthogonal to everything:
$$A = \{(1,0),\ (0,0)\}, \qquad (1,0)\cdot(0,0) = 0.$$
Yet $A$ is linearly dependent, because $0\cdot(1,0) + 1\cdot(0,0) = (0,0)$ is a nontrivial relation (any set containing the zero vector is linearly dependent). So the implication fails without the assumption that all vectors are nonzero.