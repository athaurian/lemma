---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, sketch the image of the unit square under multiplication by the given invertible matrix. As in Example 2, number the edges of the unit square and its image so it is clear how those edges correspond.

$$A = \begin{bmatrix} 3 & -1 \\ 1 & -2 \end{bmatrix}$$

## Hint

Apply $A$ to the four vertices of the unit square, then join the images in the same order as the original vertices.

## Solution

The unit square has vertices $(0,0)$, $(1,0)$, $(1,1)$, $(0,1)$. Their images are

$$\begin{aligned} A(0,0) &= (0,0), & A(1,0) &= (3,1), \\ A(1,1) &= (2,-1), & A(0,1) &= (-1,-2). \end{aligned}$$

The image is the parallelogram with vertices

$$(0,0), \quad (3,1), \quad (2,-1), \quad (-1,-2),$$

joined in that order.

Number the edges of the unit square counterclockwise starting with the bottom edge: edge 1 from $(0,0)$ to $(1,0)$, edge 2 from $(1,0)$ to $(1,1)$, edge 3 from $(1,1)$ to $(0,1)$, edge 4 from $(0,1)$ to $(0,0)$. The corresponding image edges are:

- edge 1: $(0,0)$ to $(3,1)$
- edge 2: $(3,1)$ to $(2,-1)$
- edge 3: $(2,-1)$ to $(-1,-2)$
- edge 4: $(-1,-2)$ to $(0,0)$

Since $\det A = 3 \cdot (-2) - (-1) \cdot 1 = -5 < 0$, the boundary of the image is traversed in the opposite orientation, so the parallelogram is a flipped copy of the square.
