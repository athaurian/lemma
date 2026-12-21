---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q136"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 136
question_label: "4.10 Exercise 30"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q136.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 293 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_A: \mathbb{R}^2 \to \mathbb{R}^2$ be multiplication by

$$A = \begin{bmatrix} \cos^2\theta - \sin^2\theta & -2\sin\theta\cos\theta \\ 2\sin\theta\cos\theta & \cos^2\theta - \sin^2\theta \end{bmatrix}.$$

(a) What is the geometric effect of applying this transformation to a vector $\mathbf{x}$ in $\mathbb{R}^2$?

(b) Express the operator $T_A$ as a composition of two linear operators on $\mathbb{R}^2$.

## Hint

Use the double-angle identities, and recall that composing rotations adds their angles.

## Solution

**(a)** By the double-angle identities,

$$A = \begin{bmatrix} \cos 2\theta & -\sin 2\theta \\ \sin 2\theta & \cos 2\theta \end{bmatrix} = R_{2\theta},$$

so $T_A$ rotates every vector counterclockwise about the origin through the angle $2\theta$.

**(b)** $T_A = R_\theta \circ R_\theta$: it is the composition of two rotations, each through the angle $\theta$, because $R_\theta R_\theta = R_{2\theta} = A$.
