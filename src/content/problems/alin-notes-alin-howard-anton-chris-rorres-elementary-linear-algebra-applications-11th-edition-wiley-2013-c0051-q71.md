---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q71.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 65 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 39-40, simplify the expression assuming that $A$, $B$, $C$, and $D$ are invertible.
$$(AB)^{-1}(AC^{-1})(D^{-1}C^{-1})^{-1}D^{-1}$$

## Hint

Use $(XY)^{-1}=Y^{-1}X^{-1}$ and cancel adjacent inverse pairs.

## Solution

Since $(AB)^{-1}=B^{-1}A^{-1}$ and $(D^{-1}C^{-1})^{-1}=CD$,
$$(AB)^{-1}(AC^{-1})(D^{-1}C^{-1})^{-1}D^{-1}=B^{-1}A^{-1}AC^{-1}CDD^{-1}=B^{-1}.$$
