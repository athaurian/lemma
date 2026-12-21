---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 57
question_label: "27"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 213)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

(a) Find the area of the triangle having vertices $A(1, 0, 1)$, $B(0, 2, 3)$, and $C(2, 1, 0)$.

(b) Use the result of part (a) to find the length of the altitude from vertex $C$ to side $AB$.

## Hint

For (a) use half the norm of $\overrightarrow{AB} \times \overrightarrow{AC}$. For (b) use area $= \tfrac{1}{2}|AB| \cdot h$.

## Solution

(a) $\overrightarrow{AB} = (-1, 2, 2)$ and $\overrightarrow{AC} = (1, 1, -1)$. Their cross product is
$$(-4, 1, -3),$$
with norm $\sqrt{26}$. So the area is $\tfrac{\sqrt{26}}{2}$.

(b) $|AB| = \sqrt{1 + 4 + 4} = 3$. From area $= \tfrac{1}{2}|AB| \cdot h$,
$$h = \frac{2 \cdot \tfrac{\sqrt{26}}{2}}{3} = \frac{\sqrt{26}}{3}.$$

## Rubric Notes

Official answer (Answers to Exercises, p. A23): a. $\tfrac{\sqrt{26}}{2}$ b. $\tfrac{\sqrt{26}}{3}$
