---
id: "dm1-notes-mcs-mit-c0713-q54"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 78
question_label: "Problem 15.78"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 740 / book p. 732)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.78.

Each day, an MIT student selects a breakfast from among $b$ possibilities, lunch from among $l$ possibilities, and dinner from among $d$ possibilities. In each case one of the possibilities is Doritos. However, a legimate daily menu may include Doritos for at most one meal. Give a combinatorial (not algebraic) proof based on the number of legimate daily menus that

$$bld - [(b-1) + (l-1) + (d-1) + 1] = (l-1)(d-1) + (b-1)(d-1) + (b-1)(l-1) + (b-1)(l-1)(d-1).$$

## Hint

Count the legitimate menus twice: first as all menus minus the illegitimate ones, then by classifying a legitimate menu according to which meal (if any) is Doritos.

## Solution

First count. There are $bld$ daily menus in all. A menu is illegitimate when at least two meals are Doritos. Menus with exactly two Doritos meals number $1\cdot 1\cdot(d-1)$ (breakfast and lunch), $1\cdot(l-1)\cdot 1$ (breakfast and dinner) and $(b-1)\cdot 1\cdot 1$ (lunch and dinner). Menus with all three Doritos number $1$. So the number of legitimate menus is

$$bld - [(d-1) + (l-1) + (b-1) + 1].$$

Second count. Classify a legitimate menu by which meals, if any, include Doritos.

- Exactly one meal is Doritos, breakfast: $1\cdot(l-1)(d-1)$.
- Exactly one, lunch: $(b-1)\cdot 1\cdot(d-1)$.
- Exactly one, dinner: $(b-1)(l-1)\cdot 1$.
- No meal is Doritos: $(b-1)(l-1)(d-1)$.

These cases are disjoint and cover every legitimate menu, so the number of legitimate menus is also

$$(l-1)(d-1) + (b-1)(d-1) + (b-1)(l-1) + (b-1)(l-1)(d-1).$$

Both counts equal the number of legitimate menus, so the two expressions are equal.
