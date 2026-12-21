---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q55.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Draw a figure that shows the image of the triangle with vertices $(0, 0), (1, 0)$, and $(0.5, 1)$ under multiplication by

$$A = \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}.$$

(b) Find a succession of shears, compressions, expansions, and reflections that produces the same image.

## Hint

For (b) reduce $A$ to the identity with elementary row operations, as in Exercises 11-14.

## Solution

(a) The vertices map to

$$(0, 0) \mapsto (0, 0), \quad (1, 0) \mapsto (1, 1), \quad (0.5, 1) \mapsto (-0.5, 1.5).$$

The image is the triangle with vertices $(0, 0), (1, 1), (-0.5, 1.5)$.

(b) Reducing $A$:

$$\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix} \xrightarrow{R_2 - R_1} \begin{bmatrix} 1 & -1 \\ 0 & 2 \end{bmatrix} \xrightarrow{\frac{1}{2}R_2} \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix} \xrightarrow{R_1 + R_2} \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},$$

so

$$A = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}.$$

Reading right to left: shear in the $x$-direction by a factor $-1$, expand in the $y$-direction by a factor 2, then shear in the $y$-direction by a factor 1.
