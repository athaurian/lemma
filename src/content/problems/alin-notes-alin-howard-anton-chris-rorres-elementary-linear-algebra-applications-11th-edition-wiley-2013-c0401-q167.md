---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q167"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q167.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-4, find the maximum and minimum values of the given quadratic form subject to the constraint $x^2 + y^2 = 1$, and determine the values of $x$ and $y$ at which the maximum and minimum occur.

2. $xy$

## Hint

The matrix is $\begin{bmatrix} 0 & 1/2 \\ 1/2 & 0 \end{bmatrix}$ with eigenvalues $\pm 1/2$.

## Solution

The matrix is $\begin{bmatrix} 0 & \frac{1}{2} \\ \frac{1}{2} & 0 \end{bmatrix}$ with eigenvalues $1/2$ and $-1/2$. Hence the maximum is $1/2$, attained at $\pm\frac{1}{\sqrt{2}}(1,1)$, and the minimum is $-1/2$, attained at $\pm\frac{1}{\sqrt{2}}(1,-1)$.
