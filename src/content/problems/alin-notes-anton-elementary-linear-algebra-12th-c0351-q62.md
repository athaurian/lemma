---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 62
question_label: "6.1 Exercise 19"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q62.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–20, find $\|p\|$ and $d(p, q)$ relative to the standard inner product on $P_2$.

$$p = -2 + x + 3x^2, \quad q = 4 - 7x^2$$

## Hint

$\|p\|^2$ is the sum of the squares of the coefficients of $p$, and $d(p,q) = \|p-q\|$.

## Solution

$$\|p\| = \sqrt{(-2)^2+1^2+3^2} = \sqrt{14}.$$

$p-q = -6+x+10x^2$, so

$$d(p,q) = \sqrt{(-6)^2+1^2+10^2} = \sqrt{137}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q62.py` recomputes both values.
