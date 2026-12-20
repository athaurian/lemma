---
id: "alin-uts-2024-q23"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 23
question_label: "23"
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
correct_choice: "Salah"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 61-62)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Benar/Salah) $P^3$ dan $P^2$ adalah dua ruang vektor yang saling asing

## Hint

Compare the degrees: what is the largest degree allowed in each space? Is every polynomial of degree at most 2 also of degree at most 3?

## Solution

**Salah.**

$P^2$ is the vector space of polynomials of degree at most 2, and $P^3$ is the vector space of polynomials of degree at most 3. Every polynomial with degree at most 2 also has degree at most 3, so
$$P^2 \subseteq P^3.$$
They are not mutually disjoint at all: for instance $1 + x$ (or the zero polynomial) belongs to both. In fact $P^2$ is a subspace of $P^3$.