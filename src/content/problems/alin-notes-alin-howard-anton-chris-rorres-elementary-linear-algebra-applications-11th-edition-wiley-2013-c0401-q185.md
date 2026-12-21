---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q185"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q185.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

20. Suppose that the Hessian matrix of a certain quadratic form $f(x, y)$ is
$$H = \begin{bmatrix} 2 & 4 \\ 4 & 2 \end{bmatrix}$$
What can you say about the location and classification of the critical points of $f$?

## Hint

The eigenvalues of $H$ determine the classification: 6 and $-2$.

## Solution

The eigenvalues of $H$ are $6$ and $-2$. Since one is positive and one negative, $H$ is indefinite at every critical point, so every critical point of $f$ is a saddle point. (The Hessian is constant, so this applies to all critical points.)
