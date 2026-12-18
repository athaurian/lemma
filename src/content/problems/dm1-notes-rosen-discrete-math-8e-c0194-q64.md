---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q64"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 64
question_label: "2.5 #16"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 209)"
has_diagram: false
---

## Problem

Show that a subset of a countable set is also countable.

## Hint

A subset inherits a listing: if $S$ can be listed as $s_1, s_2, \dots$, keep only the terms that lie in the subset.

## Solution

Let $S$ be countable and $T \subseteq S$.

If $S$ is finite, then $T$ is finite, hence countable.

If $S$ is countably infinite, list its elements as $s_1, s_2, \dots$. Delete from this list every element not in $T$. The remaining list either terminates (then $T$ is finite) or continues forever (then indexing it by $1, 2, \dots$ gives a one-to-one correspondence with $\mathbb{Z}^+$). In both cases $T$ is countable.
