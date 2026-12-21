---
id: "alin-slides-13-materi-ajar-4-1-aljabar-vektor-januari-2023-2-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Vektor pada Bidang dan Ruang (Materi Ajar 4_1, Januari 2023)"
paper_slug: "alin-slides-13-materi-ajar-4-1-aljabar-vektor-januari-2023-2"
question_number: 5
question_label: "3"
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
correct_choice: "a"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/13_Materi Ajar 4_1 Aljabar Vektor Januari 2023 (2).pdf (p. 26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Latihan 1, item 3, from the Materi Ajar 4.1 Aljabar Vektor deck."
---

## Problem

$\mathbf{u} = (5, 6)$ dan $\mathbf{v} = (3, 2)$, maka $\mathbf{u} - \mathbf{v} = \ldots$.

- a. $(2, 4)$
- b. $(8, 8)$
- c. $(15, 12)$
- d. $(8, 4)$

## Hint

Subtract component by component: first components, then second components.

## Solution

For vectors in the plane, subtraction is done coordinate by coordinate:
$$\mathbf{u}-\mathbf{v} = (u_1 - v_1,\ u_2 - v_2).$$
With $\mathbf{u} = (5, 6)$ and $\mathbf{v} = (3, 2)$:
$$\mathbf{u}-\mathbf{v} = (5 - 3,\ 6 - 2) = (2, 4).$$
That is option a.

## Rubric Notes

No rubric document and no point weights exist. The slide prints only the final answer, "Jawab: a". Cross-checked with SymPy: $(5,6)-(3,2) = (2,4)$, which is option a.
