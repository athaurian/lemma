---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q190"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 190
question_label: "6.3 Exercise 40"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q190.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Example 6 of Section 3.3 we found the orthogonal projection of the vector $x = (1, 5)$ onto the line through the origin making an angle of $\pi/6$ radians with the positive $x$-axis. Solve that same problem using Theorem 6.3.4.

## Hint

The line is spanned by $v = (\cos\tfrac{\pi}{6},\sin\tfrac{\pi}{6}) = (\tfrac{\sqrt3}{2},\tfrac12)$, which is a unit vector.

## Solution

By Theorem 6.3.4 with the unit vector $v$,

$$\operatorname{proj}_W x = \langle x,v\rangle v = \left(\tfrac{\sqrt3}{2}+\tfrac52\right)\left(\tfrac{\sqrt3}{2},\tfrac12\right) = \tfrac{5+\sqrt3}{2}\left(\tfrac{\sqrt3}{2},\tfrac12\right) = \left(\tfrac{3+5\sqrt3}{4},\tfrac{5+\sqrt3}{4}\right).$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q190.py` checks the projection numerically.
