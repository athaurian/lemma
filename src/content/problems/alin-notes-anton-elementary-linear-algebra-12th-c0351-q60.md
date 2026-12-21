---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 60
question_label: "6.1 Exercise 17"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q60.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 17–18, find $\|u\|$ and $d(u, v)$ relative to the weighted Euclidean inner product $\langle u, v\rangle = 2u_1v_1 + 3u_2v_2$ on $R^2$.

$$u = (-3, 2) \quad \text{and} \quad v = (1, 7)$$

## Hint

$\|u\| = \sqrt{\langle u,u\rangle}$ and $d(u,v) = \|u-v\|$.

## Solution

$$\|u\| = \sqrt{2(9)+3(4)} = \sqrt{18+12} = \sqrt{30}.$$

$u-v = (-4,-5)$, so

$$d(u,v) = \sqrt{2(16)+3(25)} = \sqrt{32+75} = \sqrt{107}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q60.py` recomputes both values.
