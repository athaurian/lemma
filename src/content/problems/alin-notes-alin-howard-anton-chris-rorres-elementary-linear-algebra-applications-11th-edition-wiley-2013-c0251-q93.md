---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 93
question_label: "4.9 Exercise 27"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q93.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 27–28, find the standard matrix for the reflection of $\mathbb{R}^2$ about the stated line, and then use that matrix to find the reflection of the given point about that line.

27. The reflection of $(3, 4)$ about the line that makes an angle of $\pi/3$ $(= 60^{\circ})$ with the positive $x$-axis.

## Hint

The reflection about the line at angle $\theta$ has matrix $\begin{bmatrix} \cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta \end{bmatrix}$.

## Solution

With $\theta = \pi/3$ we have $2\theta = 2\pi/3$, so $\cos 2\theta = -\tfrac{1}{2}$ and $\sin 2\theta = \tfrac{\sqrt{3}}{2}$. The standard matrix is

$$R = \begin{bmatrix} -\tfrac{1}{2} & \tfrac{\sqrt{3}}{2} \\ \tfrac{\sqrt{3}}{2} & \tfrac{1}{2} \end{bmatrix}.$$

Applying it to $(3, 4)$:

$$R\begin{bmatrix} 3 \\ 4 \end{bmatrix} = \begin{bmatrix} -\tfrac{3}{2} + 2\sqrt{3} \\ \tfrac{3\sqrt{3}}{2} + 2 \end{bmatrix}.$$
