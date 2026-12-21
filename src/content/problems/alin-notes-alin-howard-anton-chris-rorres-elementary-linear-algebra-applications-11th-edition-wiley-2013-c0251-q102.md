---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 102
question_label: "4.9 Exercise 36"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the standard matrices listed in Tables 1 and 3 are special cases of Formulas (4) and (6).

## Hint

Substitute $\theta = 0$, $\theta = \pi/2$, and (for the line $y = x$) $\theta = \pi/4$ into the projection $P_\theta$ of (4) and the reflection $H_\theta$ of (6).

## Solution

Formula (4) is $P_\theta = \begin{bmatrix} \cos^2\theta & \sin\theta\cos\theta \\ \sin\theta\cos\theta & \sin^2\theta \end{bmatrix}$ and Formula (6) is $H_\theta = \begin{bmatrix} \cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta \end{bmatrix}$.

**Table 1 (reflections):**

- About the $x$-axis, $\theta = 0$: $H_0 = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$.
- About the $y$-axis, $\theta = \pi/2$: $H_{\pi/2} = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$.
- About the line $y = x$, $\theta = \pi/4$: $H_{\pi/4} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$.

**Table 3 (projections):**

- Onto the $x$-axis, $\theta = 0$: $P_0 = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$.
- Onto the $y$-axis, $\theta = \pi/2$: $P_{\pi/2} = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$.

These are exactly the matrices listed in the tables.
