---
id: "alin-slides-13-materi-ajar-4-1-aljabar-vektor-januari-2023-2-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Vektor pada Bidang dan Ruang (Materi Ajar 4_1, Januari 2023)"
paper_slug: "alin-slides-13-materi-ajar-4-1-aljabar-vektor-januari-2023-2"
question_number: 1
question_label: "Pre-test"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "mcq"
choices:
  - key: "d"
    text: "Vektor $\\mathbf{d}$ pada gambar"
  - key: "e"
    text: "Vektor $\\mathbf{e}$ pada gambar"
  - key: "f"
    text: "Vektor $\\mathbf{f}$ pada gambar"
  - key: "g"
    text: "Vektor $\\mathbf{g}$ pada gambar"
correct_choice: "e"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/13_Materi Ajar 4_1 Aljabar Vektor Januari 2023 (2).pdf (p. 5)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Pre-test slide of the Materi Ajar 4.1 Aljabar Vektor deck."
  - "The figure is a TikZ redrawing of the slide's arrow diagram using its exact drawing coordinates, in black ink per the diagram contract; the source distinguishes the arrows by color, and the printed labels carry that role here."
---

## Problem

Manakah vektor yang merupakan $\mathbf{a}+\mathbf{b}$ ?

![Vektor a dan b beserta pilihan d, e, f, g](/diagrams/alin-slides-13-materi-ajar-4-1-aljabar-vektor-januari-2023-2-q01-fig1.svg)

## Hint

Add tip to tail: slide $\mathbf{b}$ so its tail is placed at the tip of $\mathbf{a}$, and the sum runs from the tail of $\mathbf{a}$ to the new tip of $\mathbf{b}$.

## Solution

The sum $\mathbf{a}+\mathbf{b}$ is built tip to tail: translate $\mathbf{b}$ until its tail coincides with the tip of $\mathbf{a}$. The resultant arrow starts at the tail of $\mathbf{a}$ and ends at the translated tip of $\mathbf{b}$.

In the figure, $\mathbf{a}$ points up and to the right (large rightward component, moderate upward component), while $\mathbf{b}$ points almost straight down. Their sum keeps the rightward component of $\mathbf{a}$ and has a net downward vertical component, so it must point down and to the right.

Comparing the candidates: $\mathbf{d}$ points steeply up and to the right, $\mathbf{f}$ points down and to the left, $\mathbf{g}$ points up and to the left, while $\mathbf{e}$ points down and to the right.

Only $\mathbf{e}$ has the required direction, and its length and slope match the tip-to-tail resultant exactly. Hence $\mathbf{a}+\mathbf{b} = \mathbf{e}$.

## Rubric Notes

No rubric document and no point weights exist. The slide prints only the final answer, "Jawab: e". Cross-checked independently from the arrow coordinates of the drawing: $\mathbf{e}$ is the only candidate equal to $\mathbf{a}+\mathbf{b}$.
