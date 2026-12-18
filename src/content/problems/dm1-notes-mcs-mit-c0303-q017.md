---
id: "dm1-notes-mcs-mit-c0303-q017"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 17
question_label: "8.17"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 330 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 8.20
    id: dm1-notes-mcs-mit-c0303-q020

---

## Problem

Let $\{0,1\}^{\omega}$ be the set of infinite binary sequences. Call a sequence in $\{0,1\}^{\omega}$ lonely if it never has two 1s in a row. For example, the repeating sequence
$$(0,1,0,1,0,1,0,1,0, \ldots)$$
is lonely, but the sequence
$$(0,0,1,1,0,1,0,1,0,0,0,1, \ldots)$$
is not lonely because it has two 1s next to each other. Let $F$ be the set of lonely sequences. Show that $F$ is uncountable.

Hint: Consider an "off-diagonal" argument as in Problem 8.20.

## Hint

List alleged members $s_0, s_1, \ldots$ of $F$ and change $s_k$ at position $2k$. Set every odd position to 0 so the diagonal sequence stays lonely.

## Solution

Suppose for contradiction that $F$ is countable, and list its elements with repetitions allowed: $F = \{s_0, s_1, s_2, \ldots\}$. Define a new sequence $s$ by
$$s(2k) := 1 - s_k(2k), \qquad s(2k+1) := 0 \quad \text{for all } k \in \mathbb{N}.$$

The sequence $s$ is lonely. Every 1 of $s$ is at an even position, and two even positions are never adjacent.

The sequence $s$ differs from $s_k$ at position $2k$, so $s \ne s_k$ for every $k$. So $s \in F$ but $s$ is not in the list, which contradicts the assumption that the list contains all of $F$. Therefore $F$ is uncountable.

The same conclusion follows from the injection $\{0,1\}^{\omega} \to F$ that inserts a 0 between consecutive bits, since a set containing an uncountable subset is uncountable.
