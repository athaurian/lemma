---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 86
question_label: "6.1 Exercise 43"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q86.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 365 / book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Let $u = (u_1, u_2)$ and $v = (v_1, v_2)$. Prove that the expression $\langle u, v\rangle = 3u_1v_1 + 5u_2v_2$ defines an inner product on $R^2$ by showing that the inner product axioms hold.

b. What conditions must $k_1$ and $k_2$ satisfy for the expression $\langle u, v\rangle = k_1u_1v_1 + k_2u_2v_2$ to define an inner product on $R^2$? Justify your answer.

## Hint

For (b), test the positivity axiom on the standard basis vectors.

## Solution

a. Write $w = (w_1,w_2)$ and let $k$ be a scalar.

1. Symmetry: $3u_1v_1+5u_2v_2 = 3v_1u_1+5v_2u_2$.

2. Additivity: $\langle u+v,w\rangle = 3(u_1+v_1)w_1+5(u_2+v_2)w_2 = \langle u,w\rangle+\langle v,w\rangle$.

3. Homogeneity: $\langle ku,v\rangle = 3ku_1v_1+5ku_2v_2 = k\langle u,v\rangle$.

4. Positivity: $\langle v,v\rangle = 3v_1^2+5v_2^2 \ge 0$, with equality only if $v_1 = v_2 = 0$.

b. The conditions are $k_1 > 0$ and $k_2 > 0$. If they hold, the same four axioms are verified exactly as in (a). Conversely, $\langle e_1,e_1\rangle = k_1$ and $\langle e_2,e_2\rangle = k_2$ must be positive by the positivity axiom, so both must be positive. If, say, $k_1 = 0$, then $\langle e_1,e_1\rangle = 0$ although $e_1 \neq 0$, and if $k_1 < 0$ the axiom fails outright.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q86.py` checks the four axioms for random vectors and the necessity of $k_1, k_2 > 0$.
