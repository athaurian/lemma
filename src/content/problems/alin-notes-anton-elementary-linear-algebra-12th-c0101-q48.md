---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 48
question_label: "48"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 104)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The figure is kept as a monochrome raster crop of the source page (no TikZ source was authored for this bulk transcription)."
---

## Problem

In each part of the accompanying figure, find the standard matrix for the pictured operator.

![Three panels showing an axis system with a point (x, y, z) and its image: (a) (x, z, y), (b) (z, y, x), (c) (y, x, z)](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0101-q48-fig1-fallback.png)

## Hint

Each pictured operator permutes the coordinates. Its standard matrix has $T(\mathbf{e}_j)$ as the $j$th column.

## Solution

(a) The operator sends $(x,y,z)$ to $(x,z,y)$. The images of the standard basis vectors are the columns of the matrix, so the standard matrix is
$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}.$$

(b) The operator sends $(x,y,z)$ to $(z,y,x)$, so the standard matrix is
$$\begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}.$$

(c) The operator sends $(x,y,z)$ to $(y,x,z)$, so the standard matrix is
$$\begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
