---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
---

## Problem

Find the matrix for a shear in the $x$-direction that transforms the triangle with vertices $(0,0)$, $(2,1)$, and $(3,0)$ into a right triangle with the right angle at the origin.

## Hint

A shear in the $x$-direction has matrix $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$. The right angle at the origin means the images of $(2,1)$ and $(3,0)$ are perpendicular.

## Solution

A shear in the $x$-direction has the form

$$A = \begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix},$$

so $(x, y)$ maps to $(x + ky, y)$. The three vertices map to

$$(0,0) \mapsto (0,0), \qquad (2,1) \mapsto (2 + k, 1), \qquad (3,0) \mapsto (3,0).$$

The right angle is at the origin, so the two vectors $(2 + k, 1)$ and $(3, 0)$ must be perpendicular:

$$(2 + k, 1) \cdot (3, 0) = 3(2 + k) = 0,$$

hence $k = -2$. The required matrix is

$$A = \begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix}.$$

As a check, the images are $(0,0)$, $(0,1)$, and $(3,0)$, and $(0,1) \cdot (3,0) = 0$.
