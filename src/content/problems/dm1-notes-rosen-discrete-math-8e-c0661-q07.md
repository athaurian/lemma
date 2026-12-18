---
id: "dm1-notes-rosen-discrete-math-8e-c0661-q07"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0661"
question_number: 7
question_label: "Exercise 7"
points: null
language: "en"
topics:
  - "propositional-logic"
  - "functions-and-sequences"
proposed_topics:
  - "equivalence-relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 669 / book p. 646)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the relation of logical equivalence on the set of all compound propositions is an equivalence relation. What are the equivalence classes of F and of T?

## Hint

Two propositions are logically equivalent when they have the same truth value in every row of their joint truth table. Check the three defining properties using the biconditional.

## Solution

Write $p \equiv q$ when $p$ and $q$ are logically equivalent, that is, when $p \leftrightarrow q$ is a tautology.

- Reflexive: $p \leftrightarrow p$ is a tautology, so $p \equiv p$.
- Symmetric: $p \leftrightarrow q$ and $q \leftrightarrow p$ have the same truth table, so $p \equiv q$ implies $q \equiv p$.
- Transitive: if $p \equiv q$ and $q \equiv r$, then in every row of the joint truth table $p$, $q$, and $r$ have the same value, hence $p \equiv r$.

Therefore logical equivalence is an equivalence relation.

The class of $\mathbf{F}$ is the set of all compound propositions that are logically equivalent to $\mathbf{F}$, that is, the contradictions. The class of $\mathbf{T}$ is the set of all tautologies. These two are distinct classes, and every compound proposition belongs to one class for each distinct truth-table column it realizes.
