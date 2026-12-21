---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q119.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_1 : P_n \to P_n$ and $T_2 : P_n \to P_n$ be the linear operators given by $T_1(p(x)) = p(x - 1)$ and $T_2(p(x)) = p(x + 1)$. Find $(T_1 \circ T_2)(p(x))$ and $(T_2 \circ T_1)(p(x))$.

## Hint

Substitute $x + 1$ into $p$ first and then $x - 1$ into the result, and compare with the reverse order.

## Solution

$$(T_1 \circ T_2)(p(x)) = T_1(p(x + 1)) = p((x + 1) - 1) = p(x),$$
$$(T_2 \circ T_1)(p(x)) = T_2(p(x - 1)) = p((x - 1) + 1) = p(x).$$
Both compositions return $p(x)$, so $T_1$ and $T_2$ are inverses of each other.
