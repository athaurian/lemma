---
id: dm1-notes-rosen-discrete-math-8e-c0661-q23
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 23
question_label: Exercise 23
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
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q22
- dm1-notes-rosen-discrete-math-8e-c0661-q21
---

## Problem

In Exercises 21–23 determine whether the relation with the directed graph shown is an equivalence relation.

![Directed graph of Exercise 23: four vertices in a square, a self-loop at each vertex, and double arrows along the cycle connecting consecutive vertices](/diagrams/dm1-notes-rosen-discrete-math-8e-c0661-q23-fig1.svg)

## Hint

Check transitivity on the cycle. If the graph is symmetric around a cycle, a two-step path may skip a vertex that has no direct edge.

## Solution

The relation is reflexive, since every vertex has a self-loop, and symmetric, since every edge between distinct vertices appears in both directions.

It is not transitive. There are edges from $a$ to $b$ and from $b$ to $c$, but there is no edge from $a$ to $c$.

So the relation is not an equivalence relation.
