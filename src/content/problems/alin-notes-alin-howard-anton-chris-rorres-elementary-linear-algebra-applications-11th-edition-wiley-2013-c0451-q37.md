---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q37.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

34. What relationship must exist between a matrix and its inverse if it is both Hermitian and unitary?

## Hint

For a unitary matrix $A^{-1} = A^{*}$, and for a Hermitian matrix $A^{*} = A$.

## Solution

If $A$ is unitary then $A^{-1} = A^{*}$, and if $A$ is Hermitian then $A^{*} = A$. Combining the two,
$$A^{-1} = A,$$
that is, $A^2 = I$. So a matrix that is both Hermitian and unitary is its own inverse.
