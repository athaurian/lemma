---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q121"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 70
question_label: "70"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

70. Suppose that $A$ is the multiset that has as its elements the types of computer equipment needed by one department of a university and the multiplicities are the number of pieces of each type needed, and $B$ is the analogous multiset for a second department of the university. For instance, $A$ could be the multiset $\{107 \cdot \text{personal computers}, 44 \cdot \text{routers}, 6 \cdot \text{servers}\}$ and $B$ could be the multiset $\{14 \cdot \text{personal computers}, 6 \cdot \text{routers}, 2 \cdot \text{mainframes}\}$.

a) What combination of $A$ and $B$ represents the equipment the university should buy assuming both departments use the same equipment?

b) What combination of $A$ and $B$ represents the equipment that will be used by both departments if both departments use the same equipment?

c) What combination of $A$ and $B$ represents the equipment that the second department uses, but the first department does not, if both departments use the same equipment?

d) What combination of $A$ and $B$ represents the equipment that the university should purchase if the departments do not share equipment?

## Hint

Translate each scenario into a multiset operation: "enough for both, shared" = maximum (union), "used by both" = minimum (intersection), "second but not first" = difference $B - A$, "no sharing" = sum.

## Solution

a) If both departments use the same equipment, the university must buy enough for the larger demand of each type: $\boxed{A \cup B}$ (maximum multiplicity).

b) The equipment used by both departments is $\boxed{A \cap B}$ (minimum multiplicity).

c) What the second department uses and the first does not is $\boxed{B - A}$.

d) If the departments do not share equipment, each needs its own, so the university buys $\boxed{A + B}$ (sum of multiplicities).

For the example: $A \cup B = \{107 \cdot \text{PCs}, 44 \cdot \text{routers}, 6 \cdot \text{servers}, 2 \cdot \text{mainframes}\}$; $A \cap B = \{14 \cdot \text{PCs}, 6 \cdot \text{routers}\}$; $B - A = \{2 \cdot \text{mainframes}\}$ (PCs: $14 < 107$, routers: $6 < 44$); $A + B = \{121 \cdot \text{PCs}, 50 \cdot \text{routers}, 6 \cdot \text{servers}, 2 \cdot \text{mainframes}\}$.
