---
id: "dm1-notes-rosen-discrete-math-8e-c0661-q58"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0661"
question_number: 58
question_label: "Exercise 58*"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "counting-rules"
proposed_topics:
  - "equivalence-relations"
  - "group-actions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q58.py"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

Each bead on a bracelet with three beads is either red, white, or blue, as illustrated in the figure shown.

![Bracelet with three beads on a ring: Bead 1 is red, Bead 2 is white, and Bead 3 is blue](/diagrams/dm1-notes-rosen-discrete-math-8e-c0661-q58-fig1.svg)

Define the relation $R$ between bracelets as: $(B_1, B_2)$, where $B_1$ and $B_2$ are bracelets, belongs to $R$ if and only if $B_2$ can be obtained from $B_1$ by rotating it or rotating it and then reflecting it.

a) Show that $R$ is an equivalence relation.

b) What are the equivalence classes of $R$?

## Hint

A bracelet with three beads is a triangle of colored beads. Rotations and reflections are the six symmetries of the triangle, and $R$ relates two bracelets when a symmetry carries one to the other.

## Solution

a) The symmetries of the triangle (three rotations and three reflections) form a group. The relation $R$ holds for $(B_1, B_2)$ exactly when some symmetry sends $B_1$ to $B_2$.

- **Reflexive:** the identity rotation sends $B$ to $B$.
- **Symmetric:** if a symmetry sends $B_1$ to $B_2$, its inverse is also a symmetry and sends $B_2$ back to $B_1$.
- **Transitive:** if a symmetry sends $B_1$ to $B_2$ and another sends $B_2$ to $B_3$, their composition is a symmetry sending $B_1$ to $B_3$.

b) Up to rotation and reflection, a coloring of the three beads is determined by how many beads of each color it has. The classes are:
- all beads the same color: RRR, WWW, BBB
- two beads of one color and one of another: RRW, RRB, WWR, WWB, BBR, BBW
- one bead of each color: RWB

So there are 10 equivalence classes.
