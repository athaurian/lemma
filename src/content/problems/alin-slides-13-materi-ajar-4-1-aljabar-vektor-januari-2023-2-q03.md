---
id: "alin-slides-13-materi-ajar-4-1-aljabar-vektor-januari-2023-2-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Vektor pada Bidang dan Ruang (Materi Ajar 4_1, Januari 2023)"
paper_slug: "alin-slides-13-materi-ajar-4-1-aljabar-vektor-januari-2023-2"
question_number: 3
question_label: "1"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "Vektor $\\mathbf{a}$ pada gambar"
  - key: "b"
    text: "Vektor $\\mathbf{b}$ pada gambar"
  - key: "c"
    text: "Vektor $\\mathbf{c}$ pada gambar"
  - key: "d"
    text: "Vektor $\\mathbf{d}$ pada gambar"
correct_choice: "a"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/13_Materi Ajar 4_1 Aljabar Vektor Januari 2023 (2).pdf (p. 25)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Latihan 1, item 1, from the Materi Ajar 4.1 Aljabar Vektor deck."
  - "The figure is a TikZ redrawing of the slide's arrow diagram using its exact drawing coordinates, in black ink per the diagram contract; the source distinguishes the arrows by color, and the printed labels carry that role here."
---

## Problem

Manakah vektor yang merupakan $\mathbf{u}+\mathbf{v}$ ?

![Vektor u dan v beserta pilihan a, b, c, d](/diagrams/alin-slides-13-materi-ajar-4-1-aljabar-vektor-januari-2023-2-q03-fig1.svg)

## Hint

Use the tip-to-tail rule with $\mathbf{u}$ and $\mathbf{v}$, then compare the slope and length of the resultant with each option.

## Solution

Translate $\mathbf{v}$ so that its tail is placed at the tip of $\mathbf{u}$. Then $\mathbf{u}+\mathbf{v}$ is the arrow from the tail of $\mathbf{u}$ to the translated tip of $\mathbf{v}$.

In the figure $\mathbf{u}$ points up and to the left and $\mathbf{v}$ points up and to the right, with $\mathbf{v}$ the longer of the two. Their horizontal components have opposite signs and nearly cancel, while the vertical components are both upward and add. The resultant points steeply up, leaning slightly to the right.

Comparing the candidates: $\mathbf{b}$ points down and to the right, $\mathbf{c}$ points down and to the left, and $\mathbf{d}$ points steeply up and to the left, which is the mirror image of the sum. Only $\mathbf{a}$ points steeply up and slightly to the right, with exactly the length and direction of the tip-to-tail resultant. Hence $\mathbf{u}+\mathbf{v} = \mathbf{a}$.

## Rubric Notes

No rubric document and no point weights exist. The slide prints only the final answer, "Jawab: a". Cross-checked independently from the arrow coordinates of the drawing: $\mathbf{a}$ is the only candidate equal to $\mathbf{u}+\mathbf{v}$.
