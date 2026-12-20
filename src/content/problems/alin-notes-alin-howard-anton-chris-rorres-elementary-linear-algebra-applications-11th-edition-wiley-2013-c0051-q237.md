---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q237"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q237.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 97 / book p. 83)"
rubric_files: []
has_diagram: false
---

## Problem

We proved in the text that if $T:R^n\to R^m$ is a matrix transformation, then $T(\mathbf{0})=\mathbf{0}$. Show that the converse of this result is false by finding a mapping $T:R^n\to R^m$ that is not a matrix transformation but for which $T(\mathbf{0})=\mathbf{0}$.

## Hint

Look for a nonlinear map fixing the origin.

## Solution

Take $T:R\to R$ defined by $T(x)=x^2$. Then $T(0)=0$, but $T(2)=4\neq2T(1)=2$, so $T$ is not homogeneous and hence not a matrix transformation.
