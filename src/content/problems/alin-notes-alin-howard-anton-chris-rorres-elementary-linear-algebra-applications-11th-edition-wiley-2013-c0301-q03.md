---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, find an equation for the image of the line $y = 2x$ that results from the stated transformation.

A shear by a factor $3$ in the $x$-direction.

## Hint

A shear in the $x$-direction sends $(x, y)$ to $(x + 3y, y)$. Parametrize the line, apply the shear, and eliminate the parameter.

## Solution

The shear in the $x$-direction by a factor $3$ is multiplication by

$$A = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix},$$

so a point $(x, y)$ maps to $(x + 3y, y)$.

A general point of the line is $(t, 2t)$. Its image is

$$(t + 3 \cdot 2t, 2t) = (7t, 2t).$$

If $(x', y') = (7t, 2t)$, then $t = x'/7$ and

$$y' = 2t = \frac{2}{7}x'.$$

Dropping the primes, the image is the line

$$y = \frac{2}{7}x.$$
