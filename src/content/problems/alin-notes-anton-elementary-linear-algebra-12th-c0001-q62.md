---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q62.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 38)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the following system of nonlinear equations for the unknown angles $\alpha$, $\beta$, and $\gamma$, where $0 \le \alpha \le 2\pi$, $0 \le \beta \le 2\pi$, and $0 \le \gamma < \pi$.

$$\begin{aligned} 2\sin\alpha - \cos\beta + 3\tan\gamma &= 3 \\ 4\sin\alpha + 2\cos\beta - 2\tan\gamma &= 2 \\ 6\sin\alpha - 3\cos\beta + \tan\gamma &= 9 \end{aligned}$$

## Hint

Substitute $x = \sin\alpha$, $y = \cos\beta$, $z = \tan\gamma$ and solve the resulting linear system, then invert each trigonometric equation on its stated interval.

## Solution

With $x = \sin\alpha$, $y = \cos\beta$, $z = \tan\gamma$:
$$\begin{aligned} 2x - y + 3z &= 3 \\ 4x + 2y - 2z &= 2 \\ 6x - 3y + z &= 9 \end{aligned}$$
From the first equation $y = 2x + 3z - 3$. Substituting into the second gives $2x + z = 2$, and substituting into the third gives $-8z = 0$, so $z = 0$, $x = 1$, and $y = -1$.

Back-substitute. $\sin\alpha = 1$ gives $\alpha = \frac{\pi}{2}$. $\cos\beta = -1$ gives $\beta = \pi$. $\tan\gamma = 0$ with $0 \le \gamma < \pi$ gives $\gamma = 0$.

The solution is $\alpha = \frac{\pi}{2}$, $\beta = \pi$, $\gamma = 0$.
