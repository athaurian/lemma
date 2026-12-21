---
id: "alin-slides-07-2a-aljabar-matriks-feb-2023-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian a) (Feb 2023)"
paper_slug: "alin-slides-07-2a-aljabar-matriks-feb-2023"
question_number: 8
question_label: "Latihan"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/07_2a Aljabar Matriks Feb 2023.pptx (slide 31)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan: Bukti $(A + B)C = AC + BC$.

## Hint

Compare entries and use the definition of the matrix product together with distributivity in the real numbers. Check the orders first.

## Solution

Let $A$ and $B$ be $m \times n$ and let $C$ be $n \times p$, so all the products are defined and both sides are $m \times p$. For every $i, j$,
$$((A+B)C)_{ij} = \sum_{k=1}^{n} (a_{ik} + b_{ik})c_{kj} = \sum_{k=1}^{n} (a_{ik}c_{kj} + b_{ik}c_{kj}) = \sum_{k=1}^{n} a_{ik}c_{kj} + \sum_{k=1}^{n} b_{ik}c_{kj} = (AC)_{ij} + (BC)_{ij}.$$
The second equality uses distributivity in $\mathbb{R}$ and the third splits the sum. Since all corresponding entries agree, $(A+B)C = AC + BC$.
