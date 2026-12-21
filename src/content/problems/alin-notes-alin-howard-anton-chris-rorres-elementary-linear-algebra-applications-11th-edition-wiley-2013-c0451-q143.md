---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-transformations"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, state whether the transformation is an isomorphism. No proof required.

4. $\begin{bmatrix} a & b \\ c & d \end{bmatrix} \to ad - bc$ from $M_{22}$ to $\mathbb{R}$.

## Hint

Check linearity first: a determinant is not additive in general.

## Solution

No, it is not an isomorphism, because it is not linear. The determinant is not additive. For example, with $A = B = I_2$,
$$\det(A + B) = \det(2I_2) = 4 \quad \text{but} \quad \det A + \det B = 1 + 1 = 2.$$
It also fails to be one-to-one, since every singular matrix, such as $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, maps to $0$. And $\dim(M_{22}) = 4 \ne 1 = \dim(\mathbb{R})$, so the dimensions already rule out an isomorphism.
