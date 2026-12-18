---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q33"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 33
question_label: "33"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)"
has_diagram: false
has_illegible: false
---

## Problem

33. Let $R$ be the relation on the set of people consisting of pairs $(a, b)$, where $a$ is a parent of $b$. Let $S$ be the relation on the set of people consisting of pairs $(a, b)$, where $a$ and $b$ are siblings (brothers or sisters). What are $S \circ R$ and $R \circ S$?

## Hint

Read $S \circ R$ as "$R$ first, then $S$": a parent of someone who is a sibling. Read $R \circ S$ as "$S$ first, then $R$": a sibling of someone who is a parent.

## Solution

**$S \circ R$.** $(a, c) \in S \circ R$ iff there is a person $b$ with $a$ a parent of $b$ and $b$ a sibling of $c$. Assuming siblings share their parents, a parent of $c$'s sibling is a parent of $c$, so this is the parent relation: $S \circ R = R$. (Strictly, without that assumption it is "a is a parent of a sibling of c".)

**$R \circ S$.** $(a, c) \in R \circ S$ iff there is a person $b$ with $a$ a sibling of $b$ and $b$ a parent of $c$. This says that $a$ is a sibling of a parent of $c$, that is, $a$ is an aunt or uncle of $c$ (or a parent, if the sibling relation allowed $a = b$, which it does not for distinct brothers and sisters).
