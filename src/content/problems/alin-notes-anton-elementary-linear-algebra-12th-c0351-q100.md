---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 100
question_label: "6.2 Exercise 5"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q100.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, find the cosine of the angle between $A$ and $B$ with respect to the standard inner product on $M_{22}$.

$$A = \begin{bmatrix} 2 & 6 \\ 1 & -3 \end{bmatrix}, \quad B = \begin{bmatrix} 3 & 2 \\ 1 & 0 \end{bmatrix}$$

## Hint

The standard inner product on $M_{22}$ is the dot product of the entries.

## Solution

$\langle A,B\rangle = 6+12+1+0 = 19$, $\|A\| = \sqrt{4+36+1+9} = \sqrt{50} = 5\sqrt2$, $\|B\| = \sqrt{9+4+1} = \sqrt{14}$. Hence

$$\cos\theta = \frac{19}{5\sqrt{28}} = \frac{19}{10\sqrt7}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q100.py` checks the cosine.
