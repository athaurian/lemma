---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q53.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

In accordance with part (c) of Theorem 8.6.1, show that multiplication by the invertible matrix

$$A = \begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix}$$

maps the parallel lines $y = 3x + 1$ and $y = 3x - 2$ into parallel lines.

## Hint

Find the image of a general point $(x, 3x + c)$ and observe that both image lines have the same slope.

## Solution

For a point on $y = 3x + c$,

$$A\begin{bmatrix} x \\ 3x + c \end{bmatrix} = \begin{bmatrix} 3x + 2(3x + c) \\ x + 3x + c \end{bmatrix} = \begin{bmatrix} 9x + 2c \\ 4x + c \end{bmatrix}.$$

Writing $(x', y') = (9x + 2c, 4x + c)$, eliminate $x$: $x = \frac{x' - 2c}{9}$, hence

$$y' = 4 \cdot \frac{x' - 2c}{9} + c = \frac{4}{9}x' + \frac{c}{9}.$$

Both images have slope $4/9$: for $c = 1$, $y = \frac{4}{9}x + \frac{1}{9}$, and for $c = -2$, $y = \frac{4}{9}x - \frac{2}{9}$. They are parallel, as Theorem 8.6.1(c) predicts.
