---
id: "alin-slides-13-materi-ajar-4-1-aljabar-vektor-januari-2023-2-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Vektor pada Bidang dan Ruang (Materi Ajar 4_1, Januari 2023)"
paper_slug: "alin-slides-13-materi-ajar-4-1-aljabar-vektor-januari-2023-2"
question_number: 6
question_label: "4"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "mcq"
choices:
  - key: "h"
    text: "Vektor $\\mathbf{h}$ pada gambar"
  - key: "v"
    text: "Vektor $\\mathbf{v}$ pada gambar"
  - key: "w"
    text: "Vektor $\\mathbf{w}$ pada gambar"
  - key: "n"
    text: "Vektor $\\mathbf{n}$ pada gambar"
correct_choice: "h"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/13_Materi Ajar 4_1 Aljabar Vektor Januari 2023 (2).pdf (p. 27)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Latihan 1, item 4, from the Materi Ajar 4.1 Aljabar Vektor deck."
  - "The figure is a TikZ redrawing of the slide's arrow diagram using its exact drawing coordinates, in black ink per the diagram contract; the source distinguishes the arrows by color, and the printed labels carry that role here."
---

## Problem

Tentukan vektor $\mathbf{c}$ sedemikian hingga $\mathbf{b} = \mathbf{a} + \mathbf{c}$

![Vektor a dan b beserta pilihan h, v, w, n](/diagrams/alin-slides-13-materi-ajar-4-1-aljabar-vektor-januari-2023-2-q06-fig1.svg)

## Hint

Solve the vector equation for $\mathbf{c}$ first, then read the resulting difference off the triangle formed by $\mathbf{a}$ and $\mathbf{b}$.

## Solution

Subtract $\mathbf{a}$ from both sides of $\mathbf{b} = \mathbf{a} + \mathbf{c}$:
$$\mathbf{c} = \mathbf{b} - \mathbf{a}.$$

Geometrically, draw $\mathbf{a}$ and $\mathbf{b}$ from a common initial point. The difference $\mathbf{b} - \mathbf{a}$ runs from the tip of $\mathbf{a}$ to the tip of $\mathbf{b}$: start at the tip of $\mathbf{a}$ and move until reaching the tip of $\mathbf{b}$.

In the figure $\mathbf{a}$ points up and to the right with a shallow slope, and $\mathbf{b}$ points steeply up. The arrow that closes the triangle from the tip of $\mathbf{a}$ to the tip of $\mathbf{b}$ is $\mathbf{h}$: up and to the left, shallow.

Checking the other candidates: $\mathbf{v}$ points down and to the right, $\mathbf{w}$ points down and to the left, and $\mathbf{n}$ points up and to the left but is much steeper (nearly vertical) and longer. Hence $\mathbf{c} = \mathbf{h}$.

## Rubric Notes

No rubric document and no point weights exist. The slide prints only the final answer, "Jawab: c = h". Cross-checked independently from the arrow coordinates of the drawing: $\mathbf{h}$ is the only candidate equal to $\mathbf{b} - \mathbf{a}$, and the nearest decoy, $\mathbf{n}$, differs by more than 20 points in length.
