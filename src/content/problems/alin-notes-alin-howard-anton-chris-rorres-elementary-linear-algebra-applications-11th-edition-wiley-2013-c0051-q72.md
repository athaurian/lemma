---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q72.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 65 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 39-40, simplify the expression assuming that $A$, $B$, $C$, and $D$ are invertible.
$$(AC^{-1})^{-1}(AC^{-1})(AC^{-1})^{-1}AD^{-1}$$

## Hint

Use $(XY)^{-1}=Y^{-1}X^{-1}$ and cancel adjacent inverse pairs.

## Solution

Since $(AC^{-1})^{-1}=CA^{-1}$,
$$(AC^{-1})^{-1}(AC^{-1})(AC^{-1})^{-1}AD^{-1}=CA^{-1}\cdot AC^{-1}\cdot CA^{-1}\cdot AD^{-1}=C C^{-1} C A^{-1} A D^{-1}=CD^{-1}.$$
