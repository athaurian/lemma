---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 64
question_label: "6.1 Exercise 21"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q64.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 21–22, find $\|U\|$ and $d(U, V)$ relative to the standard inner product on $M_{22}$.

$$U = \begin{bmatrix} 3 & -2 \\ 4 & 8 \end{bmatrix}, \quad V = \begin{bmatrix} -1 & 3 \\ 1 & 1 \end{bmatrix}$$

## Hint

Treat the matrices as vectors of four entries and use the usual norm and distance.

## Solution

$$\|U\| = \sqrt{9+4+16+64} = \sqrt{93}.$$

$U-V = \begin{bmatrix} 4 & -5 \\ 3 & 7 \end{bmatrix}$, so

$$d(U,V) = \sqrt{16+25+9+49} = \sqrt{99} = 3\sqrt{11}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q64.py` recomputes both values.
