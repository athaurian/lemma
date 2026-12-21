---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 94
question_label: "4.9 Exercise 28"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q94.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 27–28, find the standard matrix for the reflection of $\mathbb{R}^2$ about the stated line, and then use that matrix to find the reflection of the given point about that line.

28. The reflection of $(1, 2)$ about the line that makes an angle of $\pi/4$ $(= 45^{\circ})$ with the positive $x$-axis.

## Hint

For $\theta = \pi/4$, $2\theta = \pi/2$, so $\cos 2\theta = 0$ and $\sin 2\theta = 1$.

## Solution

The standard matrix is

$$R = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},$$

which is the reflection about the line $y = x$. Hence

$$R\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}.$$
