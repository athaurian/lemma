---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q117.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

Rework Exercise 15 given that $T_1 : M_{22} \to M_{22}$ and $T_2 : M_{22} \to M_{22}$ are the linear transformations, $T_1(A) = kA$ and $T_2(A) = A^T$, where $k$ is a scalar.

## Hint

Both transformations now have $M_{22}$ as domain and codomain, so both compositions are defined. Use $(kA)^T = kA^T$.

## Solution

(a) $(T_1 \circ T_2)(A) = T_1(A^T) = kA^T$.

(b) $(T_2 \circ T_1)(A) = T_2(kA) = (kA)^T = kA^T$.

Both compositions exist and give the same result, $kA^T$.
