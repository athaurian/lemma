---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q164"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch14-review-sample-test"
question_number: 15
question_label: "Sample Test Problem 15"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q164.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 783)"
rubric_files: []
has_diagram: false
---

## Problem

Let $C$ be the circle that is the intersection of the plane $ax + by + z = 0$ $(a \ge 0, b \ge 0)$ and the sphere $x^2 + y^2 + z^2 = 9$. For $\mathbf{F} = y\mathbf{i} - x\mathbf{j} + 3y\mathbf{k}$, evaluate
$$\oint_C \mathbf{F}\cdot\mathbf{T}\,ds$$
Hint: Use Stokes's Theorem.

## Hint

Take the normal $(a, b, 1)$ of the plane. The projection of $C$ is the ellipse $x^2 + y^2 + (ax + by)^2 = 9$.

## Solution

$\operatorname{curl}\mathbf{F} = (3, 0, -2)$. Take $S$ to be the disk of the plane $z = -ax - by$ inside the sphere, with the upward normal $\mathbf{n}\,dS = (a, b, 1)\,dx\,dy$ (choosing the orientation that goes counterclockwise viewed from above). Then
$$(\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS = (3a - 2)\,dx\,dy.$$
The projection of $C$ is the ellipse $x^2 + y^2 + (ax + by)^2 \le 9$, whose quadratic form has matrix $\begin{pmatrix} 1 + a^2 & ab \\ ab & 1 + b^2\end{pmatrix}$ with determinant $1 + a^2 + b^2$. Its area is $\dfrac{9\pi}{\sqrt{1 + a^2 + b^2}}$. Hence
$$\oint_C \mathbf{F}\cdot\mathbf{T}\,ds = \boxed{\frac{9\pi(3a - 2)}{\sqrt{1 + a^2 + b^2}}}.
