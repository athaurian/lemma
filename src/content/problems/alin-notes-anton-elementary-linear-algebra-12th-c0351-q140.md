---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 140
question_label: "6.2 Exercise 45"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove: If $u$ and $v$ are $n \times 1$ matrices and $A$ is an $n \times n$ matrix, then

$$(v^TA^TAu)^2 \le (u^TA^TAu)(v^TA^TAv).$$

## Hint

Apply the Cauchy–Schwarz inequality to the vectors $Au$ and $Av$ in $R^n$.

## Solution

The left factor is the dot product $v^TA^TAu = (Au)\cdot(Av)$, and likewise $u^TA^TAu = \|Au\|^2$ and $v^TA^TAv = \|Av\|^2$. The Cauchy–Schwarz inequality in $R^n$ gives

$$((Au)\cdot(Av))^2 \le \|Au\|^2\|Av\|^2,$$

which is exactly the claimed inequality.
