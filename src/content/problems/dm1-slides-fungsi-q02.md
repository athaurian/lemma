---
id: "dm1-slides-fungsi-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Fungsi"
paper_slug: "dm1-slides-fungsi"
question_number: 2
question_label: "Contoh (slide 6)"
points: null
language: "id"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-fungsi-q02.py"
source_files:
  - "md_01/slides/fungsi.pdf (p. 6)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The A-to-B diagram is vector graphics, which means the arrows carry no text layer. The mapping a -> z, b -> y, c -> z, d -> z was reconstructed from the PDF drawing primitives (line endpoints and arrowheads) and is reproduced as TikZ."
  - "The slide prints no answers. The solution was derived from the diagram and checked with the verification script."
---

## Problem

![Diagram fungsi dari A ke B](/diagrams/dm1-slides-fungsi-q02-fig1.svg)

- Peta (image) dari subset $S = \{a,b,c\}$ adalah ...
- Peta (image) dari subset $S = \{c,d\}$ adalah ...

## Hint

The image of a subset $S$ is the set of all values $f(s)$ for $s \in S$. Follow the arrow that leaves each element of $S$ and collect the endpoints.

## Solution

From the diagram the arrows are $a \mapsto z$, $b \mapsto y$, $c \mapsto z$ and $d \mapsto z$.

- For $S = \{a, b, c\}$ the arrows end at $z$, $y$ and $z$, and $f(S) = \boxed{\{y, z\}}$.
- For $S = \{c, d\}$ both arrows end at $z$, and $f(S) = \boxed{\{z\}}$.
