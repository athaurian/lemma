---
id: "dm1-notes-mcs-mit-c0264-q001"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 1
question_label: "7.1"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "sets"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 266 / book p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The set $\mathrm{OBT}$ of Ordered Binary Trees is defined recursively as follows:

Base case: $\langle\text{leaf}\rangle$ is an OBT, and

Constructor case: if $R$ and $S$ are OBT's, then $\langle\text{node}, R, S\rangle$ is an OBT.

If $T$ is an OBT, let $n_T$ be the number of node labels in $T$ and $l_T$ be the number of leaf labels in $T$.

Prove by structural induction that for all $T \in \mathrm{OBT}$,
$$l_T = n_T + 1.$$

## Hint

Induct on the recursive definition of OBT. In the constructor case a tree is a root node with two subtrees, so both $n_T$ and $l_T$ split as a sum over the subtrees (plus one node label for the root).

## Solution

We prove $P(T) :\iff l_T = n_T + 1$ for all $T \in \mathrm{OBT}$ by structural induction.

Base case: $T = \langle\text{leaf}\rangle$. It has no node labels, $n_T = 0$, and one leaf label, $l_T = 1$. Hence $l_T = 1 = n_T + 1$.

Constructor case: $T = \langle\text{node}, R, S\rangle$ where $R, S \in \mathrm{OBT}$. The node labels of $T$ are the root label together with the node labels of $R$ and $S$, so $n_T = n_R + n_S + 1$. The leaf labels of $T$ are exactly the leaf labels of $R$ together with those of $S$, so $l_T = l_R + l_S$. By the induction hypothesis, $l_R = n_R + 1$ and $l_S = n_S + 1$. Therefore
$$l_T = (n_R + 1) + (n_S + 1) = (n_R + n_S + 1) + 1 = n_T + 1.$$

By structural induction, $l_T = n_T + 1$ for every $T \in \mathrm{OBT}$.
