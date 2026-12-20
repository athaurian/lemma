---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q49.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 115)"
rubric_files: []
has_diagram: false
---

## Problem

Use Gauss-Jordan elimination to solve for $x'$ and $y'$ in terms of $x$ and $y$.

$$x = x'\cos\theta - y'\sin\theta, \qquad y = x'\sin\theta + y'\cos\theta$$

## Hint

The coefficient matrix is a rotation matrix. Reduce the augmented matrix, using $\cos^2\theta + \sin^2\theta = 1$ to create the pivots.

## Solution

With unknowns $x'$ and $y'$, the augmented matrix is

$$\begin{bmatrix} \cos\theta & -\sin\theta & x \\ \sin\theta & \cos\theta & y \end{bmatrix}$$

Replace the first row by $\cos\theta$ times row 1 plus $\sin\theta$ times row 2, and the second row by $-\sin\theta$ times row 1 plus $\cos\theta$ times row 2:

$$\begin{bmatrix} \cos^2\theta + \sin^2\theta & -\sin\theta\cos\theta + \cos\theta\sin\theta & x\cos\theta + y\sin\theta \\ -\sin\theta\cos\theta + \sin\theta\cos\theta & \sin^2\theta + \cos^2\theta & -x\sin\theta + y\cos\theta \end{bmatrix}$$

Since $\cos^2\theta + \sin^2\theta = 1$, this is

$$\begin{bmatrix} 1 & 0 & x\cos\theta + y\sin\theta \\ 0 & 1 & -x\sin\theta + y\cos\theta \end{bmatrix}$$

Therefore

$$x' = x\cos\theta + y\sin\theta, \qquad y' = -x\sin\theta + y\cos\theta.$$
