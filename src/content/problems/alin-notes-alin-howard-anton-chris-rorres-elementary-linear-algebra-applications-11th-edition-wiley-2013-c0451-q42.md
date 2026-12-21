---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "inner-product-spaces"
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

39. Prove that if $A$ is a unitary matrix, then so is $A^{*}$.

## Hint

A matrix is unitary when $A A^{*} = A^{*}A = I$. Apply this to $A^{*}$ and use $(A^{*})^{*} = A$.

## Solution

If $A$ is unitary, then $AA^{*} = A^{*}A = I$. To test $A^{*}$, compute
$$A^{*}(A^{*})^{*} = A^{*}A = I \quad \text{and} \quad (A^{*})^{*}A^{*} = AA^{*} = I,$$
using $(A^{*})^{*} = A$. These are exactly the two identities that define a unitary matrix, so $A^{*}$ is unitary (with $(A^{*})^{-1} = A$).
