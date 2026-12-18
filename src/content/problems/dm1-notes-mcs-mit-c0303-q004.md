---
id: "dm1-notes-mcs-mit-c0303-q004"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 4
question_label: "8.4"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 325 / book p. 317)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if there is a total injective ($[\ge 1$ out; $\le 1$ in]) relation from $S$ to $\mathbb{N}$, then $S$ is countable.

## Hint

Translate the relation into a total injective function, then use the equivalence between $S \mathrel{\text{inj}} \mathbb{N}$ and $\mathbb{N} \mathrel{\text{surj}} S$.

## Solution

A relation from $S$ to $\mathbb{N}$ that is total and injective is a function $f: S \to \mathbb{N}$ that is total and injective. So $S \mathrel{\text{inj}} \mathbb{N}$.

By Lemma 8.1.3.1, $A \mathrel{\text{surj}} B$ iff $B \mathrel{\text{inj}} A$, so $\mathbb{N} \mathrel{\text{surj}} S$. Lemma 8.1.9 states that a set $C$ is countable iff $\mathbb{N} \mathrel{\text{surj}} C$. With $\mathbb{N} \mathrel{\text{surj}} S$, the set $S$ is countable.
