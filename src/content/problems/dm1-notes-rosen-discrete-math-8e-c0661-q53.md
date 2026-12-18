---
id: "dm1-notes-rosen-discrete-math-8e-c0661-q53"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0661"
question_number: 53
question_label: "Exercise 53"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
proposed_topics:
  - "partitions"
  - "equivalence-relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the partition of the set of all identifiers in C formed by the equivalence classes of identifiers with respect to the equivalence relation $R_{31}$ is a refinement of the partition formed by equivalence classes of identifiers with respect to the equivalence relation $R_8$. (Compilers for “old” C consider identifiers the same when their names agree in their first eight characters, while compilers in standard C consider identifiers the same when their names agree in their first 31 characters.)

## Hint

Repeat the argument that $R_4$ refines $R_3$, with 31 in place of 4 and 8 in place of 3. Every identifier that agrees in 31 characters agrees in 8.

## Solution

Let $s$ be an identifier and take $t \in [s]_{R_{31}}$. Then either $t = s$, or both have length at least 31 and agree in their first 31 characters.

- If $t = s$, then $t \in [s]_{R_8}$ because $R_8$ is reflexive.
- Otherwise both have length at least 31, hence at least 8, and agreeing in the first 31 characters implies agreeing in the first 8. So $t\,R_8\,s$.

In both cases $t \in [s]_{R_8}$, so $[s]_{R_{31}} \subseteq [s]_{R_8}$. Every block of the $R_{31}$ partition lies inside a block of the $R_8$ partition, so the $R_{31}$ partition refines the $R_8$ partition.
