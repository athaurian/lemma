---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q82"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 82
question_label: "8.1 Exercise 18"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q82.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $V$ be the subspace of $C[0, 2\pi]$ spanned by the vectors $1$, $\sin x$, and $\cos x$, and let $T : V \to \mathbb{R}^{3}$ be the evaluation transformation at the sequence of points $0, \pi, 2\pi$. Find

a. $T(1 + \sin x + \cos x)$

b. $\ker(T)$

c. $R(T)$

## Hint

Evaluate $p(x) = a + b\sin x + c\cos x$ at $0$, $\pi$, and $2\pi$ using the values of sine and cosine at those points.

## Solution

**a.** $T(1+\sin x+\cos x) = (2, 0, 2)$.

**b.** For $p = a + b\sin x + c\cos x$,
$$T(p) = (a+c,\ a-c,\ a+c).$$
Setting this equal to zero gives $a+c = 0$ and $a-c = 0$, so $a = c = 0$ and $p = b\sin x$. Hence $\ker(T) = \operatorname{span}\{\sin x\}$.

**c.** From the formula, $R(T) = \{(a+c,\ a-c,\ a+c)\} = \{(s, t, s)\}$, the plane spanned by $(1,1,1)$ and $(1,-1,1)$, which has dimension $2$ (matching rank $= 3 - 1$).
