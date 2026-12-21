---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q187"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 495 / book p. 481)"
rubric_files: []
has_diagram: false
---

## Problem

21. In each part, fill in the missing part of the equation.

(a) $[T_2 \circ T_1]_{B',B} = [T_2]_?\,[T_1]_{B',B}$

(b) $[T_3 \circ T_2 \circ T_1]_{B',B} = [T_3]_?\,[T_2]_{B'',B'}\,[T_1]_{B',B}$

## Hint

For the product of two matrices of linear transformations to be defined, the second index (domain basis) of the left factor must equal the first index (codomain basis) of the right factor. The outer indices of the product must match the indices on the left side.

## Solution

(a) The right factor is $[T_1]_{B',B}$, so $T_2$ must be read on the basis $B'$, and the left side has first index $B'$. Hence
$$[T_2 \circ T_1]_{B',B} = [T_2]_{B',B'}\,[T_1]_{B',B},$$
and the missing part is $[T_2]_{B',B'}$.

(b) The rightmost factor is $[T_1]_{B',B}$ and the middle one is $[T_2]_{B'',B'}$. So $T_3$ must be read on $B''$, and the left side has first index $B'$. Hence
$$[T_3 \circ T_2 \circ T_1]_{B',B} = [T_3]_{B',B''}\,[T_2]_{B'',B'}\,[T_1]_{B',B},$$
and the missing part is $[T_3]_{B',B''}$.
