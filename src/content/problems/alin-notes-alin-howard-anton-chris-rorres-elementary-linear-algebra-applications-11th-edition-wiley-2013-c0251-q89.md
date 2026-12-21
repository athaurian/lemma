---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 89
question_label: "4.9 Exercise 23"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q89.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In each part of Exercises 23–24, the effect of some matrix operator on the unit square is shown. Find the standard matrix for an operator with that effect.

(a) ![The unit square mapped to the rectangle from (0,0) to (2,1)](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q89-fig1.svg)

(b) ![The unit square mapped to the parallelogram with vertices (0,0), (1,0), (2,1), (1,1)](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q89-fig2.svg)

## Hint

The columns of the standard matrix are the images of $\mathbf{e}_1 = (1, 0)$ and $\mathbf{e}_2 = (0, 1)$, which are two adjacent edges of the image parallelogram.

## Solution

**(a)** The image of the unit square is the rectangle $[0, 2] \times [0, 1]$, so $(1, 0) \mapsto (2, 0)$ and $(0, 1) \mapsto (0, 1)$. Hence

$$A = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}.$$

**(b)** The image is the parallelogram with vertices $(0,0)$, $(1,0)$, $(2,1)$, $(1,1)$, so $(1, 0) \mapsto (1, 0)$ and $(0, 1) \mapsto (1, 1)$. Hence

$$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}.$$
