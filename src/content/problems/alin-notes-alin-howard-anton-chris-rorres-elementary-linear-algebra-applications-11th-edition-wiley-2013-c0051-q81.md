---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 49
question_label: "49"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q81.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 65 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

Assuming that all matrices are $n\times n$ and invertible, solve for $D$.
$$C^TB^{-1}A^2BAC^{-1}DA^{-2}B^TC^{-2}=C^T$$

## Hint

Isolate $D$ as $X^{-1}C^TY^{-1}$ where $X$ and $Y$ are the factors on its left and right.

## Solution

Write the equation as $XDY=C^T$ with $X=C^TB^{-1}A^2BAC^{-1}$ and $Y=A^{-2}B^TC^{-2}$. Then
$$D=X^{-1}C^TY^{-1}=CA^{-1}B^{-1}A^{-2}BC^{-T}\cdot C^T\cdot C^2B^{-T}A^2,$$
so
$$D=CA^{-1}B^{-1}A^{-2}BC^2B^{-T}A^2.$$
