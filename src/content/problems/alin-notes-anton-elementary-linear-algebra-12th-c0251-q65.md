---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 65
question_label: "4.5 Exercise T2"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q65.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $V$ be the subspace of $C^\infty(-\infty, \infty)$ spanned by the vectors in the set
$$B = \{1, \cos x, \cos^2 x, \cos^3 x, \cos^4 x, \cos^5 x\}$$
and accept without proof that $B$ is a basis for $V$. Confirm that the following vectors are in $V$, and find their coordinate vectors relative to $B$.
$$f_0 = 1, \quad f_1 = \cos x, \quad f_2 = \cos 2x, \quad f_3 = \cos 3x, \quad f_4 = \cos 4x, \quad f_5 = \cos 5x$$

## Hint

Use the multiple-angle identities $\cos n\theta = T_n(\cos\theta)$, where $T_n$ is the $n$-th Chebyshev polynomial.

## Solution

Writing $c = \cos x$, the multiple-angle identities give
$$\begin{aligned} \cos 2x &= 2c^2 - 1, \\ \cos 3x &= 4c^3 - 3c, \\ \cos 4x &= 8c^4 - 8c^2 + 1, \\ \cos 5x &= 16c^5 - 20c^3 + 5c. \end{aligned}$$
Each is a polynomial in $c = \cos x$, so all the vectors lie in $V$. Their coordinate vectors relative to $B = \{1, c, c^2, c^3, c^4, c^5\}$ are
$$[f_0]_B = (1, 0, 0, 0, 0, 0),$$
$$[f_1]_B = (0, 1, 0, 0, 0, 0),$$
$$[f_2]_B = (-1, 0, 2, 0, 0, 0),$$
$$[f_3]_B = (0, -3, 0, 4, 0, 0),$$
$$[f_4]_B = (1, 0, -8, 0, 8, 0),$$
$$[f_5]_B = (0, 5, 0, -20, 0, 16).$$
