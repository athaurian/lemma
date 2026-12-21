---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q91"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 91
question_label: "4.9 Exercise 25"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q91.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 25–26, find the standard matrix for the orthogonal projection of $\mathbb{R}^2$ onto the stated line, and then use that matrix to find the orthogonal projection of the given point onto that line.

25. The orthogonal projection of $(3, 4)$ onto the line that makes an angle of $\pi/3$ $(= 60^{\circ})$ with the positive $x$-axis.

## Hint

The orthogonal projection onto the line at angle $\theta$ has matrix $\begin{bmatrix} \cos^2\theta & \sin\theta\cos\theta \\ \sin\theta\cos\theta & \sin^2\theta \end{bmatrix}$.

## Solution

For $\theta = \pi/3$, $\cos\theta = \tfrac{1}{2}$ and $\sin\theta = \tfrac{\sqrt{3}}{2}$, so the standard matrix is

$$P = \begin{bmatrix} \tfrac{1}{4} & \tfrac{\sqrt{3}}{4} \\ \tfrac{\sqrt{3}}{4} & \tfrac{3}{4} \end{bmatrix}.$$

Applying it to $(3, 4)$:

$$P\begin{bmatrix} 3 \\ 4 \end{bmatrix} = \begin{bmatrix} \tfrac{3}{4} + \sqrt{3} \\ \tfrac{3\sqrt{3}}{4} + 3 \end{bmatrix}.$$
