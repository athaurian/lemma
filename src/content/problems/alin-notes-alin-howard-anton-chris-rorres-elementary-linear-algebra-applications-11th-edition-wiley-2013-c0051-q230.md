---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q230"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q230.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 97 / book p. 83)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-24, use Theorem 1.8.2 to show that $T$ is not a matrix transformation.

(a) $T(x,y)=(x^2,\ y)$

(b) $T(x,y,z)=(x,\ y,\ xz)$

## Hint

Find vectors violating additivity or homogeneity.

## Solution

(a) $T(2,0)=(4,0)$ but $2T(1,0)=2(1,0)=(2,0)$, so $T$ is not homogeneous.

(b) $T(1,0,0)+T(0,0,1)=(1,0,0)+(0,0,0)=(1,0,0)$, while $T(1,0,1)=(1,0,1)$. Additivity fails.
