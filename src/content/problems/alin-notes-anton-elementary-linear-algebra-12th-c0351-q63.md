---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 63
question_label: "6.1 Exercise 20"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q63.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–20, find $\|p\|$ and $d(p, q)$ relative to the standard inner product on $P_2$.

$$p = -5 + 2x + x^2, \quad q = 3 + 2x - 4x^2$$

## Hint

Compute the coefficient vectors of $p$ and $p-q$, then their lengths.

## Solution

$$\|p\| = \sqrt{25+4+1} = \sqrt{30}.$$

$p-q = -8+0x+5x^2$, so

$$d(p,q) = \sqrt{64+0+25} = \sqrt{89}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q63.py` recomputes both values.
