---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 16
question_label: "Contoh 3.3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 30)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 3.3: penerapan hukum Phytagoras

Diberikan dua vektor di $R^4$ yang saling ortogonal:
$$\mathbf{u} = (0,1,0,0), \qquad \mathbf{v} = (1,0,1,2)$$

Tunjukkan bahwa $\lVert \mathbf{u}+\mathbf{v} \rVert^2 = \lVert \mathbf{u} \rVert^2 + \lVert \mathbf{v} \rVert^2$.

## Hint

Compute $\mathbf{u}+\mathbf{v}$, then each squared norm as the dot product of a vector with itself.

## Solution

First $\mathbf{u}+\mathbf{v} = (1,1,1,2)$, so
$$\lVert \mathbf{u}+\mathbf{v} \rVert^2 = 1^2+1^2+1^2+2^2 = 7.$$
Also $\lVert \mathbf{u} \rVert^2 = 0+1+0+0 = 1$ and $\lVert \mathbf{v} \rVert^2 = 1+0+1+4 = 6$. Hence
$$\lVert \mathbf{u} \rVert^2 + \lVert \mathbf{v} \rVert^2 = 1+6 = 7 = \lVert \mathbf{u}+\mathbf{v} \rVert^2.$$

The equality holds because $\langle \mathbf{u}, \mathbf{v} \rangle = 0\cdot 1 + 1\cdot 0 + 0\cdot 1 + 0\cdot 2 = 0$, so the general Pythagoras theorem applies.
