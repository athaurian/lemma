---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

Let
$$A = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}.$$

(a) Show that
$$A^2 = \begin{bmatrix} \cos 2\theta & -\sin 2\theta \\ \sin 2\theta & \cos 2\theta \end{bmatrix} \quad \text{and} \quad A^3 = \begin{bmatrix} \cos 3\theta & -\sin 3\theta \\ \sin 3\theta & \cos 3\theta \end{bmatrix}.$$

(b) Based on your answer to part (a), make a guess at the form of the matrix $A^n$ for any positive integer $n$.

(c) By considering the geometric effect of multiplication by $A$, obtain the result in part (b) geometrically.

## Hint

Use the addition formulas for sine and cosine, and interpret $A$ as a rotation.

## Solution

(a) Multiplying,
$$A^2 = \begin{bmatrix} \cos^2\theta - \sin^2\theta & -2\sin\theta\cos\theta \\ 2\sin\theta\cos\theta & \cos^2\theta - \sin^2\theta \end{bmatrix} = \begin{bmatrix} \cos 2\theta & -\sin 2\theta \\ \sin 2\theta & \cos 2\theta \end{bmatrix},$$
using $\cos 2\theta = \cos^2\theta - \sin^2\theta$ and $\sin 2\theta = 2\sin\theta\cos\theta$. Multiplying this by $A$ and using the formulas for $\cos 3\theta$ and $\sin 3\theta$ gives the stated $A^3$.

(b) Guess:
$$A^n = \begin{bmatrix} \cos n\theta & -\sin n\theta \\ \sin n\theta & \cos n\theta \end{bmatrix}.$$

(c) The matrix $A$ is the standard matrix of the rotation of the plane about the origin through the angle $\theta$. Applying $A$ $n$ times performs $n$ successive rotations by $\theta$, which is a single rotation through $n\theta$. Its standard matrix is exactly the matrix in part (b), confirming the guess geometrically.
