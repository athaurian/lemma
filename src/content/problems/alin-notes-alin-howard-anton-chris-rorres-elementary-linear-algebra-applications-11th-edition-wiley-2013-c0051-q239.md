---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q239"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 97 / book p. 83)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Prove: If $T:R^n\to R^m$ is a matrix transformation, then $T(\mathbf{0})=\mathbf{0}$; that is, $T$ maps the zero vector in $R^n$ into the zero vector in $R^m$.

(b) The converse of this is not true. Find an example of a function $T$ for which $T(\mathbf{0})=\mathbf{0}$ but which is not a matrix transformation.

## Hint

For (a) write $T=T_A$ and use $A\mathbf{0}=\mathbf{0}$. For (b) use a nonlinear map that fixes the origin.

## Solution

(a) If $T=T_A$ for an $m\times n$ matrix $A$, then $T(\mathbf{0})=A\mathbf{0}=\mathbf{0}$.

(b) $T:R\to R$, $T(x)=x^2$, satisfies $T(0)=0$, but $T(2)=4\neq2T(1)=2$, so $T$ is not a matrix transformation.
