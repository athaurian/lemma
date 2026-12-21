---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 36
question_label: "36"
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

36. Use properties of the transpose and complex conjugate to prove parts (b) and (d) of Theorem 7.5.1.

## Hint

Recall that $A^{*} = \overline{A}^{T}$ and use $(\overline{A+B}) = \overline{A}+\overline{B}$, $\overline{kA} = \bar{k}\overline{A}$ together with $(A+B)^{T} = A^{T}+B^{T}$ and $(kA)^{T} = kA^{T}$.

## Solution

Part (b) asserts $(A+B)^{*} = A^{*}+B^{*}$. By definition and the linearity of conjugation and transposition,
$$(A+B)^{*} = \overline{(A+B)}^{T} = \left(\overline{A}+\overline{B}\right)^{T} = \overline{A}^{T}+\overline{B}^{T} = A^{*}+B^{*}.$$

Part (d) asserts $(kA)^{*} = \bar{k}A^{*}$ for a complex scalar $k$. Again,
$$(kA)^{*} = \overline{(kA)}^{T} = \left(\bar{k}\overline{A}\right)^{T} = \bar{k}\overline{A}^{T} = \bar{k}A^{*}.$$
Note that the scalar is conjugated, since $\overline{kA} = \bar{k}\overline{A}$.
