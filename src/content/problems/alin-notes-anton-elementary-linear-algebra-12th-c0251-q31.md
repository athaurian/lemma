---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 31
question_label: "4.4 Exercise T2"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q31.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 252 / book p. 238)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that $S = \{\cos t, \sin t, \cos 2t, \sin 2t\}$ is a linearly independent set in $C(-\infty, \infty)$ by evaluating the left side of the equation
$$c_1\cos t + c_2\sin t + c_3\cos 2t + c_4\sin 2t = 0$$
at sufficiently many values of $t$ to obtain a linear system whose only solution is $c_1 = c_2 = c_3 = c_4 = 0$.

## Hint

The equation must hold for every $t$. Choose four values of $t$ that make the resulting coefficient matrix invertible.

## Solution

Evaluate at $t = 0, \pi/2, \pi, \pi/4$. Using $\cos 0 = 1$, $\sin 0 = 0$, $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$, $\cos\pi = -1$, $\sin\pi = 0$, $\cos 2t = \cos\pi = -1$ at $t = \pi/2$, and $\sin 2t = \sin(\pi/2) = 1$ at $t = \pi/4$, the system is
$$\begin{aligned} t = 0:&\quad c_1 + c_3 = 0 \\ t = \pi/2:&\quad c_2 - c_3 = 0 \\ t = \pi:&\quad -c_1 + c_3 = 0 \\ t = \pi/4:&\quad c_4 = 0 \end{aligned}$$
The first and third equations give $c_3 = -c_1$ and $c_3 = c_1$, hence $c_1 = c_3 = 0$. Then the second equation gives $c_2 = 0$, and the fourth gives $c_4 = 0$. Since the only solution is trivial, $S$ is linearly independent.
