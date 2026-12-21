---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q61.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 38)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the following nonlinear system has 18 solutions if $0 \le \alpha \le 2\pi$, $0 \le \beta \le 2\pi$, and $0 \le \gamma \le 2\pi$.

$$\begin{aligned} \sin\alpha + 2\cos\beta + 3\tan\gamma &= 0 \\ 2\sin\alpha + 5\cos\beta + 3\tan\gamma &= 0 \\ -\sin\alpha - 5\cos\beta + 5\tan\gamma &= 0 \end{aligned}$$

[Hint: Begin by making the substitutions $x = \sin\alpha$, $y = \cos\beta$, and $z = \tan\gamma$.]

## Hint

Substitute $x = \sin\alpha$, $y = \cos\beta$, $z = \tan\gamma$ to turn the system into a 3 by 3 linear system, then count the angle solutions on each interval.

## Solution

With $x = \sin\alpha$, $y = \cos\beta$, $z = \tan\gamma$ the system becomes
$$\begin{aligned} x + 2y + 3z &= 0 \\ 2x + 5y + 3z &= 0 \\ -x - 5y + 5z &= 0 \end{aligned}$$
The coefficient determinant is
$$\begin{vmatrix} 1 & 2 & 3 \\ 2 & 5 & 3 \\ -1 & -5 & 5 \end{vmatrix} = 1(25 + 15) - 2(10 + 3) + 3(-10 + 5) = 40 - 26 - 15 = -1 \neq 0,$$
so the only solution is $x = y = z = 0$. Then:

- $\sin\alpha = 0$ with $0 \le \alpha \le 2\pi$ gives $\alpha \in \{0, \pi, 2\pi\}$: 3 choices.
- $\cos\beta = 0$ with $0 \le \beta \le 2\pi$ gives $\beta \in \{\frac{\pi}{2}, \frac{3\pi}{2}\}$: 2 choices.
- $\tan\gamma = 0$ with $0 \le \gamma \le 2\pi$ gives $\gamma \in \{0, \pi, 2\pi\}$: 3 choices.

The choices are independent, so the system has $3 \cdot 2 \cdot 3 = 18$ solutions.
