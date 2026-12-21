---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q84"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

27. (a) Use the result in Exercise 26 to prove that multiplication by a $2 \times 2$ orthogonal matrix is a rotation if $\det(A) = 1$ and a reflection followed by a rotation if $\det(A) = -1$.
(b) In the case where the transformation in part (a) is a reflection followed by a rotation, show that the same transformation can be accomplished by a single reflection about an appropriate line through the origin. What is that line? [Hint: See Formula (6) of Section 4.9.]

## Hint

The determinant of the first form in Exercise 26 is $1$ and of the second is $-1$. A reflection about a line at angle $\phi$ has matrix $\begin{bmatrix} \cos 2\phi & \sin 2\phi \\ \sin 2\phi & -\cos 2\phi \end{bmatrix}$.

## Solution

(a) For $A = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ we have $\det A = \cos^2\theta + \sin^2\theta = 1$, and $A$ is exactly the standard matrix for rotation through $\theta$.

For $A = \begin{bmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{bmatrix}$ we have $\det A = -\cos^2\theta - \sin^2\theta = -1$. Taking $\phi = \theta/2$, the reflection about the line at angle $\phi$ has matrix
$$\begin{bmatrix} \cos 2\phi & \sin 2\phi \\ \sin 2\phi & -\cos 2\phi \end{bmatrix} = \begin{bmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{bmatrix} = A.$$
(b) The computation shows the transformation is a single reflection about the line through the origin making angle $\phi = \theta/2$ with the positive $x$-axis.
