---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q85.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

28. In each part, use the result in Exercise 27(a) to determine whether multiplication by $A$ is a rotation or a reflection followed by rotation. Find the angle of rotation in both cases, and in the case where it is a reflection followed by a rotation find an equation for the line through the origin referenced in Exercise 27(b).
(a) $A = \begin{bmatrix} -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix}$
(b) $A = \begin{bmatrix} -\frac{1}{2} & \frac{\sqrt{3}}{2} \\ \frac{\sqrt{3}}{2} & \frac{1}{2} \end{bmatrix}$

## Hint

Compare with the two forms in Exercise 26: the first is a rotation by $\theta$, the second is a reflection about the line at angle $\theta/2$.

## Solution

(a) Here $A$ has the second form of Exercise 26 with $\cos\theta = -1/\sqrt{2}$ and $\sin\theta = 1/\sqrt{2}$, so $\theta = 3\pi/4$ and $\det A = -1$. Multiplication is a reflection followed by a rotation, and equivalently a single reflection about the line at angle $\theta/2 = 3\pi/8$. The line has equation $y = \tan(3\pi/8)\,x$.

(b) Again $A$ has the second form, with $\cos\theta = -1/2$ and $\sin\theta = \sqrt{3}/2$, so $\theta = 2\pi/3$ and $\det A = -1$. Multiplication is a reflection followed by a rotation, and equivalently a single reflection about the line at angle $\theta/2 = \pi/3$, whose equation is $y = \sqrt{3}\,x$.
