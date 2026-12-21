---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

44. Prove that if $A$ is an invertible matrix, then $A^{*}$ is invertible, and $(A^{*})^{-1} = (A^{-1})^{*}$.

## Hint

Take the conjugate transpose of $AA^{-1} = A^{-1}A = I$ and use $(AB)^{*} = B^{*}A^{*}$.

## Solution

Since $A$ is invertible, $AA^{-1} = A^{-1}A = I$. Taking the conjugate transpose of both equations and using $(AB)^{*} = B^{*}A^{*}$ and $I^{*} = I$,
$$(A^{-1})^{*}A^{*} = I \quad \text{and} \quad A^{*}(A^{-1})^{*} = I.$$
These two identities show that $A^{*}$ is invertible and that its inverse is $(A^{-1})^{*}$, that is, $(A^{*})^{-1} = (A^{-1})^{*}$.
