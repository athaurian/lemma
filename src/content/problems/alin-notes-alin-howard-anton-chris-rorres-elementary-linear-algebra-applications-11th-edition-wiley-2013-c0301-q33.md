---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q33.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Express $(4a, a - b, a + 2b)$ as a linear combination of $(4, 1, 1)$ and $(0, -1, 2)$.

(b) Express $(3a + b + 3c, -a + 4b - c, 2a + b + 2c)$ as a linear combination of $(3, -1, 2)$ and $(1, 4, 1)$.

(c) Express $(2a - b + 4c, 3a - c, 4b + c)$ as a linear combination of three nonzero vectors.

## Hint

Look for coefficients that reproduce each component, or solve for the coefficients by comparing components.

## Solution

(a) Comparing components suggests coefficients $a$ and $b$:

$$a(4, 1, 1) + b(0, -1, 2) = (4a, a - b, a + 2b).$$

(b) Comparing components suggests coefficients $a + c$ and $b$:

$$(a + c)(3, -1, 2) + b(1, 4, 1) = (3a + 3c + b, -a - c + 4b, 2a + 2c + b) = (3a + b + 3c, -a + 4b - c, 2a + b + 2c).$$

(c) One choice is

$$a(2, 3, 0) + b(-1, 0, 4) + c(4, -1, 1) = (2a - b + 4c, 3a - c, 4b + c).$$

The three vectors $(2,3,0)$, $(-1,0,4)$, and $(4,-1,1)$ are nonzero (and in fact linearly independent, since the determinant of the matrix with these columns is $59 \ne 0$).
