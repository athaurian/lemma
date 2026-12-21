---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 144
question_label: "4.10 Exercise T2"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q144.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 293 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

T2. Find the standard matrix for the linear operator on $\mathbb{R}^2$ that first reflects each point in the plane about the line through the origin that makes an angle of $27^{\circ}$ with the positive $x$-axis and then projects the resulting point orthogonally onto the line through the origin that makes an angle of $51^{\circ}$ with the positive $x$-axis.

## Hint

The reflection about the line at angle $\alpha$ has matrix $\begin{bmatrix} \cos 2\alpha & \sin 2\alpha \\ \sin 2\alpha & -\cos 2\alpha \end{bmatrix}$ and the projection onto the line at angle $\beta$ has matrix $\begin{bmatrix} \cos^2\beta & \sin\beta\cos\beta \\ \sin\beta\cos\beta & \sin^2\beta \end{bmatrix}$. The projection is applied last.

## Solution

The standard matrix is $P_{51^{\circ}} H_{27^{\circ}}$, where

$$H_{27^{\circ}} = \begin{bmatrix} \cos 54^{\circ} & \sin 54^{\circ} \\ \sin 54^{\circ} & -\cos 54^{\circ} \end{bmatrix}, \qquad P_{51^{\circ}} = \begin{bmatrix} \cos^2 51^{\circ} & \sin 51^{\circ}\cos 51^{\circ} \\ \sin 51^{\circ}\cos 51^{\circ} & \sin^2 51^{\circ} \end{bmatrix}.$$

Multiplying and rounding to four decimal places,

$$P_{51^{\circ}}H_{27^{\circ}} \approx \begin{bmatrix} 0.6285 & 0.0329 \\ 0.7761 & 0.0407 \end{bmatrix}.$$
