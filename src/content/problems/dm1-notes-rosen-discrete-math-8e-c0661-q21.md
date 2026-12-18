---
id: dm1-notes-rosen-discrete-math-8e-c0661-q21
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 21
question_label: Exercise 21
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
- dm1-notes-rosen-discrete-math-8e-c0661-q22
---

## Problem

In Exercises 21–23 determine whether the relation with the directed graph shown is an equivalence relation.

![Directed graph of Exercise 21: vertices a, b, c, d in a square, a self-loop at each vertex, and edges both ways between a and c and between a and d](/diagrams/dm1-notes-rosen-discrete-math-8e-c0661-q21-fig1.svg)

## Hint

An equivalence relation needs a loop at every vertex (reflexivity), both directions for every edge (symmetry), and a shortcut for every two-step path (transitivity). Look for a two-step path without its shortcut.

## Solution

The relation is reflexive, since every vertex has a self-loop, and symmetric, since every edge between distinct vertices appears in both directions.

It is not transitive. There are edges from $c$ to $a$ and from $a$ to $d$, but there is no edge from $c$ to $d$.

So the relation is not an equivalence relation.
