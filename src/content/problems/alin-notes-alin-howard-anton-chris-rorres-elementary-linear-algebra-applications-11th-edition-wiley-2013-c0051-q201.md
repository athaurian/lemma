---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q201"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 88 / book p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

We showed in the text that the product of symmetric matrices is symmetric if and only if the matrices commute. Is the product of commuting skew-symmetric matrices skew-symmetric? Explain.

## Hint

Compute $(AB)^T$ for skew-symmetric $A,B$ that commute.

## Solution

No, not in general. If $A$ and $B$ are skew-symmetric, then
$$(AB)^T=B^TA^T=(-B)(-A)=BA.$$
If $A$ and $B$ commute, $BA=AB$, so $(AB)^T=AB$: the product is symmetric, not skew-symmetric. For instance with $A=B=\begin{bmatrix}0&1\\-1&0\end{bmatrix}$ (which trivially commutes with itself), $AB=-I$, a symmetric matrix. The product can be both symmetric and skew-symmetric only when it is the zero matrix.
