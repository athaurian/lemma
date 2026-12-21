---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 92
question_label: "4.9 Exercise 26"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q92.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 25–26, find the standard matrix for the orthogonal projection of $\mathbb{R}^2$ onto the stated line, and then use that matrix to find the orthogonal projection of the given point onto that line.

26. The orthogonal projection of $(1, 2)$ onto the line that makes an angle of $\pi/4$ $(= 45^{\circ})$ with the positive $x$-axis.

## Hint

With $\theta = \pi/4$, $\cos\theta = \sin\theta = \tfrac{\sqrt{2}}{2}$, so $\cos^2\theta = \sin^2\theta = \tfrac{1}{2}$ and $\sin\theta\cos\theta = \tfrac{1}{2}$.

## Solution

The standard matrix is

$$P = \begin{bmatrix} \tfrac{1}{2} & \tfrac{1}{2} \\ \tfrac{1}{2} & \tfrac{1}{2} \end{bmatrix},$$

and

$$P\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} \tfrac{3}{2} \\ \tfrac{3}{2} \end{bmatrix},$$

which is the point $(\tfrac{3}{2}, \tfrac{3}{2})$ on the line $y = x$.
