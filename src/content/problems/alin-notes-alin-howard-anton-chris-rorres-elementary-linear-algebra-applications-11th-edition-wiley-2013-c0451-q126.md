---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q126.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_1 : V \to V$ be the dilation $T_1(v) = 4v$. Find a linear operator $T_2 : V \to V$ such that $T_2 \circ T_1 = I$ and $T_1 \circ T_2 = I$.

## Hint

Undo the dilation by scaling with the reciprocal of $4$.

## Solution

Take $T_2(v) = \frac{1}{4}v$. Then for every $v$,
$$(T_2 \circ T_1)(v) = T_2(4v) = \frac{1}{4}(4v) = v, \qquad (T_1 \circ T_2)(v) = T_1\left(\frac{1}{4}v\right) = 4 \cdot \frac{1}{4}v = v.$$
Hence $T_2 \circ T_1 = I = T_1 \circ T_2$, so $T_2 = T_1^{-1}$.
