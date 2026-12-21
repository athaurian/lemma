---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q64.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

Use Formula (3) to find the standard matrix for a rotation of $\pi/2$ radians about the axis determined by $v = (1, 1, 1)$. [Note: Formula (3) requires that the vector defining the axis of rotation have length 1.]

## Hint

Normalize $v$ to $u = (\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}})$, then use $\cos \frac{\pi}{2} = 0$ and $\sin \frac{\pi}{2} = 1$.

## Solution

With $u = \left( \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}} \right)$, $a = b = c = \frac{1}{\sqrt{3}}$, $\cos \frac{\pi}{2} = 0$, and $\sin \frac{\pi}{2} = 1$, Formula (3) gives

$$\begin{bmatrix} a^2 & ab - c & ac + b \\ ab + c & b^2 & bc - a \\ ac - b & bc + a & c^2 \end{bmatrix} = \begin{bmatrix} \frac{1}{3} & \frac{1}{3} - \frac{\sqrt{3}}{3} & \frac{1}{3} + \frac{\sqrt{3}}{3} \\ \frac{1}{3} + \frac{\sqrt{3}}{3} & \frac{1}{3} & \frac{1}{3} - \frac{\sqrt{3}}{3} \\ \frac{1}{3} - \frac{\sqrt{3}}{3} & \frac{1}{3} + \frac{\sqrt{3}}{3} & \frac{1}{3} \end{bmatrix}.$$
