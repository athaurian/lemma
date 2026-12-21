---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q170"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q170.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, find the maximum and minimum values of the given quadratic form subject to the constraint $x^2 + y^2 + z^2 = 1$ and determine the values of $x$, $y$, and $z$ at which the maximum and minimum occur.

5. $9x^2 + 4y^2 + 3z^2$

## Hint

The matrix is diagonal.

## Solution

The matrix is $\operatorname{diag}(9,4,3)$ with eigenvalues $9, 4, 3$. Hence the maximum is $9$, attained at $(\pm 1, 0, 0)$, and the minimum is $3$, attained at $(0, 0, \pm 1)$.
