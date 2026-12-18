---
id: dm1-notes-rosen-discrete-math-8e-c0661-q22
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 22
question_label: Exercise 22
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 670 / book p. 647)
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
- Graph reconstructed from the PDF vector drawing commands (vertices, edge strokes, arrowhead orientation), not from the text layer.
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0661-q23
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q23
- dm1-notes-rosen-discrete-math-8e-c0661-q21
---

## Problem

In Exercises 21–23 determine whether the relation with the directed graph shown is an equivalence relation.

![Directed graph of Exercise 22: vertices a, b on top and d, c below, a self-loop at each vertex, and edges both ways between a and d and between b and c](/diagrams/dm1-notes-rosen-discrete-math-8e-c0661-q22-fig1.svg)

## Hint

Check the three properties on the graph. Two-step paths must be checked for every starting vertex, but here the edges split the vertices into two separate groups.

## Solution

The relation is reflexive, since every vertex has a self-loop, and symmetric, since every edge between distinct vertices appears in both directions.

It is transitive. The only vertices joined by edges are $a$ with $d$ and $b$ with $c$, and within each pair every ordered pair of distinct vertices is already an edge, so no two-step path needs a new shortcut.

So the relation is an equivalence relation, with equivalence classes $\boxed{\{a, d\}}$ and $\boxed{\{b, c\}}$.
