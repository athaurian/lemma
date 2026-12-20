---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q231"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q231.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 97 / book p. 83)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-24, use Theorem 1.8.2 to show that $T$ is not a matrix transformation.

(a) $T(x,y)=(x,\ y+1)$

(b) $T(x_1,x_2,x_3)=(x_1,\ x_2,\ \sqrt{x_3})$

## Hint

Check whether $T(\mathbf{0})=\mathbf{0}$, or look for a failure of homogeneity.

## Solution

(a) $T(0,0)=(0,1)\neq(0,0)$, so $T$ is not linear and hence not a matrix transformation.

(b) $T(0,0,4)=(0,0,2)$, but $2T(0,0,1)=2(0,0,1)=(0,0,2)$ holds, so test additivity instead: $T(0,0,1)+T(0,0,1)=(0,0,2)$, while $T(0,0,2)=(0,0,\sqrt2)\neq(0,0,2)$. Thus $T$ is not additive.
