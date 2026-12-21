---
id: "alin-slides-23-6a-rhkd-panjang-jarak-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - RHKD Panjang Jarak (23_6a)"
paper_slug: "alin-slides-23-6a-rhkd-panjang-jarak"
question_number: 1
question_label: "Latihan"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-23-6a-rhkd-panjang-jarak-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/23_6a RHKD Panjang Jarak .pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the RHKD Panjang Jarak deck. No answer is printed on the slide."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan:

- Tentukan panjang vektor $(1, 2, 0, 0)$.
- Tentukkan jarak antara $(1, 2, 3)$ ke $(1, 1, 1)$.

## Hint

The length of a vector is $\sqrt{\mathbf{a} \cdot \mathbf{a}}$, and the distance between two vectors is the length of their difference.

## Solution

For $\mathbf{a} = (1, 2, 0, 0)$:
$$\lVert \mathbf{a} \rVert = \sqrt{\mathbf{a} \cdot \mathbf{a}} = \sqrt{1^2 + 2^2 + 0^2 + 0^2} = \sqrt{5}.$$

For $\mathbf{a} = (1, 2, 3)$ and $\mathbf{b} = (1, 1, 1)$, the difference is $\mathbf{a} - \mathbf{b} = (0, 1, 2)$, so
$$d(\mathbf{a}, \mathbf{b}) = \lVert \mathbf{a} - \mathbf{b} \rVert = \sqrt{0^2 + 1^2 + 2^2} = \sqrt{5}.$$
