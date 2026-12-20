---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q82"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 50
question_label: "50"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q82.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 65 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

Assuming that all matrices are $n\times n$ and invertible, solve for $D$.
$$ABC^TDBA^TC=AB^T$$

## Hint

Isolate $D$ as $X^{-1}AB^TY^{-1}$ where $X$ and $Y$ are the factors on its left and right.

## Solution

Write the equation as $XDY=AB^T$ with $X=ABC^T$ and $Y=BA^TC$. Then
$$D=X^{-1}AB^TY^{-1}=C^{-T}B^{-1}A^{-1}AB^TC^{-1}A^{-T}B^{-1},$$
so
$$D=C^{-T}B^{-1}B^TC^{-1}A^{-T}B^{-1}.$$
