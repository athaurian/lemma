---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, find an equation for the image of the line $y = 2x$ that results from the stated transformation.

A compression with factor $1/2$ in the $y$-direction.

## Hint

A compression in the $y$-direction sends $(x, y)$ to $(x, y/2)$.

## Solution

The compression in the $y$-direction with factor $1/2$ is multiplication by

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 1/2 \end{bmatrix},$$

so a point $(x, y)$ maps to $(x, y/2)$.

A general point of the line is $(t, 2t)$. Its image is

$$(t, t),$$

which satisfies $y = x$. Dropping primes, the image is the line

$$y = x.$$
