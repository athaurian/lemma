---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

22. Can an orthogonal operator $T_A : R^n \to R^n$ map nonzero vectors that are not orthogonal into orthogonal vectors? Justify your answer.

## Hint

Orthogonal operators preserve dot products.

## Solution

No. If $A$ is orthogonal, then $\langle A\mathbf{x}, A\mathbf{y}\rangle = \langle \mathbf{x}, \mathbf{y}\rangle$ for all $\mathbf{x}, \mathbf{y}$. For nonzero vectors that are not orthogonal, $\langle \mathbf{x}, \mathbf{y}\rangle \neq 0$, hence $\langle A\mathbf{x}, A\mathbf{y}\rangle \neq 0$, so $A\mathbf{x}$ and $A\mathbf{y}$ are not orthogonal. (Orthogonality $A$ is invertible, so $A\mathbf{x}$ and $A\mathbf{y}$ are also nonzero.)
