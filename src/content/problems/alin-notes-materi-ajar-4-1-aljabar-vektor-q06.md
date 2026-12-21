---
id: "alin-notes-materi-ajar-4-1-aljabar-vektor-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 4.1 Aljabar Vektor"
paper_slug: "alin-notes-materi-ajar-4-1-aljabar-vektor"
question_number: 6
question_label: "2"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "$(2, 4)$"
  - key: "b"
    text: "$(8, 8)$"
  - key: "c"
    text: "$(15, 12)$"
  - key: "d"
    text: "$(8, 4)$"
correct_choice: "b"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-1-aljabar-vektor-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_1 Aljabar Vektor.pdf (p. 29)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 1 (lanjutan)

2. $\mathbf{u} = (5, 6)$ dan $\mathbf{v} = (3, 2)$, maka $\mathbf{u}+\mathbf{v} = \ldots$

## Hint

Add corresponding components: the first component of the sum is the sum of the first components, and likewise for the second.

## Solution

Vectors in the plane are added component by component:

$$
\mathbf{u}+\mathbf{v} = (5, 6)+(3, 2) = (5+3,\ 6+2) = (8, 8).
$$

Option $c$, $(15, 12)$, comes from multiplying the components, and $(2, 4)$ is the difference $\mathbf{u}-\mathbf{v}$, not the sum. The correct choice is $b$, $(8, 8)$, which matches the source's answer key "Jawab: b".
