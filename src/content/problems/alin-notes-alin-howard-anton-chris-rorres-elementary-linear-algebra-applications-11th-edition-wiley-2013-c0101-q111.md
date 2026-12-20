---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 126)"
rubric_files: []
has_diagram: false
---

## Problem

Explain why the determinant of a matrix with integer entries must be an integer.

## Hint

Use cofactor expansion and induction on the size of the matrix.

## Solution

Proceed by induction on $n$ for an $n \times n$ matrix $A$ with integer entries.

For $n = 1$, $\det(A) = a_{11}$ is an integer.

For $n \ge 2$, expand along the first row:

$$\det(A) = \sum_{j=1}^{n} (-1)^{1+j} a_{1j} M_{1j}.$$

Each minor $M_{1j}$ is the determinant of an $(n-1) \times (n-1)$ matrix with integer entries, so by the induction hypothesis $M_{1j}$ is an integer. Each $a_{1j}$ is an integer as well, so every product $(-1)^{1+j} a_{1j} M_{1j}$ is an integer, and a finite sum of integers is an integer. Hence $\det(A)$ is an integer.
