---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "matrix-algebra"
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

Working with Proofs

37. Use properties of the transpose and complex conjugate to prove parts (a) and (e) of Theorem 7.5.1.

## Hint

Use $A^{*} = \overline{A}^{T}$ together with $(A^{T})^{T} = A$, $\overline{\overline{A}} = A$ and $(AB)^{T} = B^{T}A^{T}$.

## Solution

Part (a) asserts $(A^{*})^{*} = A$. Since $A^{*} = \overline{A}^{T}$,
$$(A^{*})^{*} = \overline{\left(\overline{A}^{T}\right)}^{T} = \left(A^{T}\right)^{T} = A,$$
because conjugating twice returns $A$ and transposing twice returns $A$.

Part (e) asserts $(AB)^{*} = B^{*}A^{*}$. Using $(AB)^{T} = B^{T}A^{T}$ and $\overline{AB} = \overline{A}\,\overline{B}$,
$$(AB)^{*} = \overline{(AB)}^{T} = \left(\overline{A}\,\overline{B}\right)^{T} = \overline{B}^{T}\overline{A}^{T} = B^{*}A^{*}.$$
Notice that the order of the factors is reversed, exactly as for the ordinary transpose.
