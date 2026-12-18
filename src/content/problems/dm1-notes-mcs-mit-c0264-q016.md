---
id: "dm1-notes-mcs-mit-c0264-q016"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 16
question_label: "7.16"
points: null
language: "en"
topics:
  - "sets"
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 275-276 / book pp. 267-268)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Define the sets $F_1$ and $F_2$ recursively:

- $F_1$:
  - $5 \in F_1$,
  - if $n \in F_1$, then $5n \in F_1$.
- $F_2$:
  - $5 \in F_2$,
  - if $n, m \in F_1$, then $nm \in F_2$.

(a) Show that one of these definitions is technically ambiguous. (Remember that "ambiguous recursive definition" has a technical mathematical meaning which does not imply that the ambiguous definition is unclear.)

(b) Briefly explain what advantage unambiguous recursive definitions have over ambiguous ones.

(c) A way to prove that $F_1 = F_2$, is to show first that $F_1 \subseteq F_2$ and second that $F_2 \subseteq F_1$. One of these containments follows easily by structural induction. Which one? What would be the induction hypothesis? (You do not need to complete a proof.)

## Hint

(a) Look for an element of $F_2$ with two different derivations. (c) The easy containment needs only the induction hypothesis "the element is in $F_2$" plus the base element $5 \in F_1$.

## Solution

(a) $F_2$ is ambiguous. For example, $125 = 5 \cdot 25 = 25 \cdot 5$: since $5, 25 \in F_1$, the constructor of $F_2$ gives $125 \in F_2$ in two different ways.

(b) In an unambiguous definition every element has exactly one derivation, so a function defined recursively on the definition is automatically well-defined. In an ambiguous definition a recursively defined function may be inconsistent unless one proves that all derivations of the same element give the same value.

(c) $F_1 \subseteq F_2$ follows easily by structural induction on the definition of $F_1$. The induction hypothesis is $n \in F_2$: the base case is $5 \in F_2$, and in the constructor case, if $n \in F_1$ (so $n \in F_2$ by the induction hypothesis), then $5n \in F_2$ because $5 \in F_1$ and $n \in F_1$ and $F_2$ is closed under products of elements of $F_1$.
