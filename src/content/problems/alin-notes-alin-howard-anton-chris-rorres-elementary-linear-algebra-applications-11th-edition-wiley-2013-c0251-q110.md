---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 110
question_label: "4.10 Exercise 4"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q110.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 291 / book p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, determine whether the operators $T_1$ and $T_2$ commute, that is, whether $T_1 \circ T_2 = T_2 \circ T_1$.

4. $T_1: \mathbb{R}^3 \to \mathbb{R}^3$ is the rotation about the $x$-axis through an angle $\theta_1$, and $T_2: \mathbb{R}^3 \to \mathbb{R}^3$ is the rotation about the $z$-axis through an angle $\theta_2$.

## Hint

Compare $R_x(\theta_1)R_z(\theta_2)$ with $R_z(\theta_2)R_x(\theta_1)$ entry by entry.

## Solution

With $R_x(\theta_1) = \begin{bmatrix} 1 & 0 & 0 \\ 0 & \cos\theta_1 & -\sin\theta_1 \\ 0 & \sin\theta_1 & \cos\theta_1 \end{bmatrix}$ and $R_z(\theta_2) = \begin{bmatrix} \cos\theta_2 & -\sin\theta_2 & 0 \\ \sin\theta_2 & \cos\theta_2 & 0 \\ 0 & 0 & 1 \end{bmatrix}$,

$$R_xR_z - R_zR_x = \begin{bmatrix} 0 & (\cos\theta_1 - 1)\sin\theta_2 & -\sin\theta_1\sin\theta_2 \\ (\cos\theta_1 - 1)\sin\theta_2 & 0 & (\cos\theta_2 - 1)\sin\theta_1 \\ \sin\theta_1\sin\theta_2 & (\cos\theta_2 - 1)\sin\theta_1 & 0 \end{bmatrix}.$$

This is nonzero in general, for example when $\theta_1 = \theta_2 = \pi/2$. So $T_1$ and $T_2$ do not commute in general (they commute only in special cases such as $\theta_1 = 0$ or $\theta_2 = 0$).
