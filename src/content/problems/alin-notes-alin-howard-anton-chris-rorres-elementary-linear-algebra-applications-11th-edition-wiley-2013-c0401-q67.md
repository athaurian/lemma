---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q67"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

10. Are the standard matrices for the orthogonal projections in Tables 3 and 4 of Section 4.9 orthogonal?

## Hint

An orthogonal matrix is invertible. Is a projection onto a proper subspace invertible?

## Solution

No. An orthogonal projection onto a proper subspace maps many vectors to the same image and is not invertible, while every orthogonal matrix is invertible. For example, the projection of $R^2$ onto the $x$-axis has matrix $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, whose columns are not orthonormal and which equals neither the identity nor a reflection.
