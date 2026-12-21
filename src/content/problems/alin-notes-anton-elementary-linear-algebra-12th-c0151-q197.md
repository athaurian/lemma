---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q197"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 45
question_label: "45"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q197.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 196 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

45. a. Use Formula (14) and appropriate trigonometric identities to prove that multiplication by the matrix

$$H_m = \frac{1}{1 + m^2}\begin{bmatrix} 1 - m^2 & 2m \\ 2m & m^2 - 1 \end{bmatrix}$$

performs a reflection about the line $y = mx$.

b. Use the result in part (a) to show that multiplication by the matrix

$$H = \begin{bmatrix} \frac{5}{13} & \frac{12}{13} \\ \frac{12}{13} & -\frac{5}{13} \end{bmatrix}$$

performs a reflection about a line through the origin, and find an equation for that line.

## Hint

If $\theta$ is the angle of the line with the $x$-axis, then $m = \tan\theta$. For (b) match the entries with $H_m$ and solve for $m$.

## Solution

a. Let $m = \tan\theta$, so $\sin 2\theta = \frac{2m}{1+m^2}$ and $\cos 2\theta = \frac{1-m^2}{1+m^2}$. Formula (14) gives

$$H_\theta = \begin{bmatrix} \cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta \end{bmatrix} = \frac{1}{1+m^2}\begin{bmatrix} 1 - m^2 & 2m \\ 2m & m^2 - 1 \end{bmatrix} = H_m.$$

Since $H_\theta$ reflects about the line at angle $\theta$, and that line is $y = mx$, $H_m$ reflects about $y = mx$.

b. The matrix $H$ has the form $H_m$ with $\frac{2m}{1+m^2} = \frac{12}{13}$ and $\frac{1-m^2}{1+m^2} = \frac{5}{13}$. The second equation gives $13 - 13m^2 = 5 + 5m^2$, so $m^2 = \frac{4}{9}$, and the first gives $12m^2 - 26m + 12 = 0$, that is, $6m^2 - 13m + 6 = 0$ with roots $m = \frac{2}{3}$ and $m = \frac{3}{2}$. The value satisfying both equations is $m = \frac{2}{3}$, so $H$ reflects about the line $y = \frac{2}{3}x$ (which can also be written $2x - 3y = 0$).
