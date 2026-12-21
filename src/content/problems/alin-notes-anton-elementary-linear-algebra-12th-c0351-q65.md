---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 65
question_label: "6.1 Exercise 22"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q65.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 21–22, find $\|U\|$ and $d(U, V)$ relative to the standard inner product on $M_{22}$.

$$U = \begin{bmatrix} 1 & 2 \\ -3 & 5 \end{bmatrix}, \quad V = \begin{bmatrix} 4 & 6 \\ 0 & 8 \end{bmatrix}$$

## Hint

The standard inner product on $M_{22}$ is the dot product of the entries.

## Solution

$$\|U\| = \sqrt{1+4+9+25} = \sqrt{39}.$$

$U-V = \begin{bmatrix} -3 & -4 \\ -3 & -3 \end{bmatrix}$, so

$$d(U,V) = \sqrt{9+16+9+9} = \sqrt{43}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q65.py` recomputes both values.
