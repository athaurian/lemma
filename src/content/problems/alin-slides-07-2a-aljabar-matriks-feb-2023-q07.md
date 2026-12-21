---
id: "alin-slides-07-2a-aljabar-matriks-feb-2023-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian a) (Feb 2023)"
paper_slug: "alin-slides-07-2a-aljabar-matriks-feb-2023"
question_number: 7
question_label: "Bukti"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/07_2a Aljabar Matriks Feb 2023.pptx (slide 30)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The slide contains only the title, so the problem restates it as a proof task."
---

## Problem

Bukti: $A + B = B + A$.

## Hint

Compare entries: two matrices of the same order are equal when every corresponding entry is equal.

## Solution

Let $A = (a_{ij})$ and $B = (b_{ij})$ both be $m \times n$. Then $A + B$ and $B + A$ both have order $m \times n$, and for every $i, j$,
$$(A + B)_{ij} = a_{ij} + b_{ij} = b_{ij} + a_{ij} = (B + A)_{ij},$$
where the middle equality is the commutativity of addition of real numbers. Since all corresponding entries agree and the orders agree, $A + B = B + A$.
