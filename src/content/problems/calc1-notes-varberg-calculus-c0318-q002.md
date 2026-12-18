---
id: "calc1-notes-varberg-calculus-c0318-q002"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.6 - Concepts Review"
paper_slug: "varberg-calculus-5-6-concepts"
question_number: 2
question_label: "2"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

The pattern of coefficients in the Parabolic Rule is _____.

## Hint

Pair the parabolic arcs: each interior node shared by two arcs is counted twice.

## Solution

In the Parabolic Rule each interior even node is shared by two parabolic arcs and contributes $2$, each odd node belongs to one arc and contributes $4$:

$$S_n = \frac{h}{3}\left[f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + \cdots + 2f(x_{n-2}) + 4f(x_{n-1}) + f(x_n)\right].$$

So the pattern is $\boxed{1, 4, 2, 4, 2, \ldots, 2, 4, 1}$.
