---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q169"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 169
question_label: "Exercise 7"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 636 / book p. 615)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Show that the relation of logical equivalence on the set of all compound propositions is an equivalence relation. What are the equivalence classes of $\mathbf{F}$ and of $\mathbf{T}$?

## Hint

$p$ and $q$ are logically equivalent exactly when $p \leftrightarrow q$ is a tautology, that is, when $p$ and $q$ have the same truth table.

## Solution

Write $p \sim q$ when $p$ and $q$ are logically equivalent.

Reflexive: $p \leftrightarrow p$ is a tautology, so $p \sim p$.

Symmetric: $p \leftrightarrow q$ and $q \leftrightarrow p$ have the same truth table, so $p \sim q$ implies $q \sim p$.

Transitive: if $p \sim q$ and $q \sim r$, then for every assignment of truth values to the variables, $p$ and $q$ have the same value and $q$ and $r$ have the same value, hence $p$ and $r$ have the same value, so $p \sim r$.

The class of $\mathbf{F}$ is the set of all contradictions, the compound propositions false under every assignment (for example $p \land \neg p$). The class of $\mathbf{T}$ is the set of all tautologies, the propositions true under every assignment (for example $p \lor \neg p$).
