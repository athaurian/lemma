---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q71.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

32. The numerical equation $a^2=1$ has exactly two solutions. Find at least eight solutions of the matrix equation $A^2=I_3$. [Hint: Look for solutions in which all entries off the main diagonal are zero.]

## Hint

Try diagonal matrices whose diagonal entries are $\pm1$.

## Solution

The eight diagonal matrices $\operatorname{diag}(d_1,d_2,d_3)$ with $d_i\in\{1,-1\}$ all satisfy $A^2=I_3$, since squaring a diagonal matrix squares each diagonal entry:
$$\operatorname{diag}(1,1,1),\ \operatorname{diag}(1,1,-1),\ \operatorname{diag}(1,-1,1),\ \operatorname{diag}(-1,1,1),$$
$$\operatorname{diag}(1,-1,-1),\ \operatorname{diag}(-1,1,-1),\ \operatorname{diag}(-1,-1,1),\ \operatorname{diag}(-1,-1,-1).$$

There are many more non-diagonal solutions (for example any reflection matrix such as $\begin{bmatrix}0&1&0\\1&0&0\\0&0&1\end{bmatrix}$), but these eight are distinct and all satisfy $A^2=I_3$.
