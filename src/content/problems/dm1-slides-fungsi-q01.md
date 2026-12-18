---
id: "dm1-slides-fungsi-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Fungsi"
paper_slug: "dm1-slides-fungsi"
question_number: 1
question_label: "Contoh (slide 5)"
points: null
language: "id"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-fungsi-q01.py"
source_files:
  - "md_01/slides/fungsi.pdf (p. 5)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The A-to-B diagram is vector graphics, so the arrows carry no text layer. The mapping a -> z, b -> y, c -> z, d -> z was reconstructed from the PDF drawing primitives (line endpoints and arrowheads) and is reproduced as TikZ."
  - "The slide prints no answers, so the solution was derived from the diagram and checked with the verification script."
---

## Problem

![Diagram fungsi dari A ke B](/diagrams/dm1-slides-fungsi-q01-fig1.svg)

- $f(a) = \ldots$
- Peta/image dari $d$ adalah ...
- Domain $f$ adalah ...
- Kodomain $f$ adalah ...
- Prapeta/preimage dari $y$ adalah ...
- Prapeta/Preimage(s) dari $z$ adalah ...
- $f(A) = \ldots$

## Hint

Read each arrow of the diagram. An element $b \in B$ is the image of $a \in A$ when an arrow points from $a$ to $b$. The domain is the set on the left, the codomain is the set on the right, and the preimage of $b$ collects every element that points to $b$.

## Solution

From the diagram the arrows are $a \mapsto z$, $b \mapsto y$, $c \mapsto z$ and $d \mapsto z$.

- $f(a) = \boxed{z}$
- The image of $d$ is $\boxed{z}$
- The domain of $f$ is $\boxed{\{a, b, c, d\}}$
- The codomain of $f$ is $\boxed{\{x, y, z\}}$
- The preimage of $y$ is $\boxed{\{b\}}$
- The preimages of $z$ are $\boxed{\{a, c, d\}}$
- $f(A) = \boxed{\{y, z\}}$, because $x$ has no preimage
