---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q69.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 65 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 37-38, determine whether $A$ is invertible, and if so, find the inverse. [Hint: Solve $AX=I$ for $X$ by equating corresponding entries on the two sides.]
$$A=\begin{bmatrix}1&0&1\\1&1&0\\0&1&1\end{bmatrix}$$

## Hint

Reduce $[A\mid I]$ to $[I\mid A^{-1}]$ by elementary row operations.

## Solution

$\det(A)=1(1-0)+1(1-0)=2\neq0$, so $A$ is invertible. Reducing $[A\mid I]$ gives
$$A^{-1}=\begin{bmatrix}\frac12&\frac12&-\frac12\\-\frac12&\frac12&\frac12\\\frac12&-\frac12&\frac12\end{bmatrix}.$$
