---
id: "dm1-notes-mcs-mit-c0264-q038"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 38
question_label: "7.38"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 297 / book p. 289)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Verify that every Search tree is a recursive tree.
Hint: Show that Search trees can't have shared subtrees.

## Hint

In a search tree all labels in the left subtree are smaller than the root label, and all labels in the right subtree are larger. A subtree shared by the two branches would have its labels in both sets. Induct on the recursive definition of Search tree.

## Solution

Recall Definition 7.6.8: $T \in \text{RecTr}$ if $T$ is a leaf, or $T$ is branching, $\mathrm{left}(T), \mathrm{right}(T) \in \text{RecTr}$, and $\mathrm{Subtrs}(\mathrm{left}(T)) \cap \mathrm{Subtrs}(\mathrm{right}(T)) = \varnothing$. Recall Definition 7.6.24: a leaf is a Search tree, and a branching tree $T$ is a Search tree when its branches are Search trees and $\max(\mathrm{left}(T)) < \mathrm{num}(T) < \min(\mathrm{right}(T))$.

Prove by structural induction that every Search tree is in RecTr.

Base case: a leaf is in RecTr by the base case.

Constructor case: let $T$ be a branching Search tree with branches $L = \mathrm{left}(T)$ and $R = \mathrm{right}(T)$, both Search trees, hence both in RecTr by the induction hypothesis. Suppose some subtree $S$ were in both $\mathrm{Subtrs}(L)$ and $\mathrm{Subtrs}(R)$. Every label of $S$ is a label of $L$, hence $\le \max(L) < \mathrm{num}(T)$, and also a label of $R$, hence $\ge \min(R) > \mathrm{num}(T)$, a contradiction. So $\mathrm{Subtrs}(L) \cap \mathrm{Subtrs}(R) = \varnothing$, and $T \in \text{RecTr}$ by the constructor case.

By structural induction every Search tree is a recursive tree.
