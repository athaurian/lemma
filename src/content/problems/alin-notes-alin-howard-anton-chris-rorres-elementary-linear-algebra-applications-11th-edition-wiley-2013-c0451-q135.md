---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 480 / book p. 466)"
rubric_files: []
has_diagram: false
---

## Problem

Use the definition of $T_3 \circ T_2 \circ T_1$ given by Formula (3) to prove that

(a) $T_3 \circ T_2 \circ T_1$ is a linear transformation.

(b) $T_3 \circ T_2 \circ T_1 = (T_3 \circ T_2) \circ T_1$.

(c) $T_3 \circ T_2 \circ T_1 = T_3 \circ (T_2 \circ T_1)$.

## Hint

Formula (3) defines $(T_3 \circ T_2 \circ T_1)(v) = T_3(T_2(T_1(v)))$. For (a) use the linearity of each factor one at a time. For (b) and (c) evaluate both sides at an arbitrary vector $v$.

## Solution

Write $S = T_3 \circ T_2 \circ T_1$, so $S(v) = T_3(T_2(T_1(v)))$.

(a) For vectors $u, v$ and scalars $a, b$:
$$S(au + bv) = T_3(T_2(T_1(au + bv))) = T_3(T_2(aT_1(u) + bT_1(v)))$$
using linearity of $T_1$, then
$$= T_3(aT_2(T_1(u)) + bT_2(T_1(v))) = aT_3(T_2(T_1(u))) + bT_3(T_2(T_1(v))) = aS(u) + bS(v),$$
using linearity of $T_2$ and then $T_3$. Hence $S$ is linear.

(b) For every $v$, $((T_3 \circ T_2) \circ T_1)(v) = (T_3 \circ T_2)(T_1(v)) = T_3(T_2(T_1(v))) = S(v)$. Two transformations with the same action on every vector are equal.

(c) For every $v$, $(T_3 \circ (T_2 \circ T_1))(v) = T_3((T_2 \circ T_1)(v)) = T_3(T_2(T_1(v))) = S(v)$, so the two compositions are equal.
