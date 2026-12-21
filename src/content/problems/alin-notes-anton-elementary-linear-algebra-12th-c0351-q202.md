---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q202"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 202
question_label: "6.3 Exercise 52"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Step 3 of the proof of Theorem 6.3.5, it was stated that "the linear independence of $\{u_1, u_2, \ldots, u_n\}$ ensures that $v_3 \neq 0$." Prove this statement.

## Hint

If $v_3$ were zero, $u_3$ would be a linear combination of $v_1$ and $v_2$, hence of $u_1$ and $u_2$.

## Solution

By construction $v_1 = u_1$ and $v_2 = u_2 - \frac{\langle u_2,v_1\rangle}{\|v_1\|^2}v_1$, so both are linear combinations of $u_1, u_2$, and conversely $u_1, u_2$ are linear combinations of $v_1, v_2$.

Suppose $v_3 = 0$. Then

$$u_3 = \tfrac{\langle u_3,v_1\rangle}{\|v_1\|^2}v_1+\tfrac{\langle u_3,v_2\rangle}{\|v_2\|^2}v_2,$$

a linear combination of $v_1, v_2$ and therefore of $u_1, u_2$, contradicting the linear independence of $\{u_1, u_2, u_3\}$. Hence $v_3 \neq 0$.
