---
id: "dm1-notes-mcs-mit-c0303-q025"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 25
question_label: "8.25"
points: null
language: "en"
topics:
  - "sets"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0303-q025.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 335 / book p. 327)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ and $B$ be countably infinite sets:
$$A = \{a_0, a_1, a_2, a_3, \ldots\}$$
$$B = \{b_0, b_1, b_2, b_3, \ldots\}$$
Show that their product $A \times B$ is also a countable set by showing how to list the elements of $A \times B$. You need only show enough of the initial terms in your sequence to make the pattern clear—a half dozen or so terms usually suffice.

## Hint

List the pairs in order of the anti-diagonal $i + j$, as the table of pairs was walked in Problem 8.13.

## Solution

List the pairs by increasing anti-diagonal $i + j$:
$$(a_0, b_0); \quad (a_0, b_1), (a_1, b_0); \quad (a_0, b_2), (a_1, b_1), (a_2, b_0); \quad (a_0, b_3), (a_1, b_2), \ldots$$

In general, after all pairs with $i + j < s$, list
$$(a_0, b_s), (a_1, b_{s-1}), \ldots, (a_s, b_0)$$
on the anti-diagonal $s$.

Every pair $(a_i, b_j)$ appears exactly once, on the anti-diagonal $s = i + j$, at position $i$ within that diagonal. The enumeration is therefore a bijection from $\mathbb{N}$ to $A \times B$, so $A \times B$ is countable. It is infinite because $A$ is infinite, so it is countably infinite.
