---
id: "dm1-notes-mcs-mit-c0111-q014"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 14
question_label: "4.14"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 131)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that for any sets $A$, $B$, $C$ and $D$, if the Cartesian products $A \times B$ and $C \times D$ are disjoint, then either $A$ and $C$ are disjoint or $B$ and $D$ are disjoint.

## Hint

Argue by contraposition: if both $A \cap C$ and $B \cap D$ are nonempty, pick $a$ in the first and $b$ in the second, and look at the pair $(a, b)$.

## Solution

We prove the contrapositive: if $A \cap C \ne \emptyset$ and $B \cap D \ne \emptyset$, then $(A \times B) \cap (C \times D) \ne \emptyset$.

Choose $a \in A \cap C$ and $b \in B \cap D$. Then $a \in A$, $b \in B$ give $(a, b) \in A \times B$, and $a \in C$, $b \in D$ give $(a, b) \in C \times D$. Hence $(a, b)$ lies in both products, so the products are not disjoint. This is the contrapositive of the claim, which is therefore proved.

## Rubric Notes

(No rubric exists for this unit.)
