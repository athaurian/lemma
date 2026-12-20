---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q247"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q247.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

Use Cramer's rule to solve for $x'$ and $y'$ in terms of $x$ and $y$.

$$x = x'\cos\theta - y'\sin\theta$$
$$y = x'\sin\theta + y'\cos\theta$$

## Hint

The coefficient matrix is a rotation matrix, and its determinant is a familiar trigonometric identity.

## Solution

The system in the unknowns $x'$ and $y'$ has coefficient matrix

$$M = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}, \qquad \det(M) = \cos^2\theta + \sin^2\theta = 1.$$

By Cramer's rule,

$$x' = \frac{\begin{vmatrix} x & -\sin\theta \\ y & \cos\theta \end{vmatrix}}{1} = x\cos\theta + y\sin\theta,$$

$$y' = \frac{\begin{vmatrix} \cos\theta & x \\ \sin\theta & y \end{vmatrix}}{1} = y\cos\theta - x\sin\theta.$$
