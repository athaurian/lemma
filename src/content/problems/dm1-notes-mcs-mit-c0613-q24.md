---
id: "dm1-notes-mcs-mit-c0613-q24"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 24
question_label: "14.24"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 654)"
has_diagram: false
---

## Problem

(a) Prove that the relation $R$ on positive functions such that $f\,R\,g$ iff $g = o(f)$ is a strict partial order.

(b) If $g$ is a positive function, prove than $f \sim g$ iff $f = g + h$ for some function $h = o(g)$.

## Hint

A strict partial order is irreflexive and transitive. For (b) rewrite $f \sim g$ as $(f-g)/g \to 0$.

## Solution

(a) Irreflexive: $f/f = 1$, which does not converge to 0, so $f\,R\,f$ never occurs. Transitive: if $f\,R\,g$ and $g\,R\,h$, that is, $g=o(f)$ and $h=o(g)$, then

$$\frac{h}{f} = \frac{h}{g}\cdot\frac{g}{f} \to 0\cdot 0 = 0,$$

so $h=o(f)$, that is, $f\,R\,h$. A relation that is irreflexive and transitive is asymmetric as well (if $f\,R\,g$ and $g\,R\,f$, transitivity would give $f\,R\,f$), so $R$ is a strict partial order.

(b) Let $h = f - g$. Then $f \sim g$ iff $\dfrac{f}{g} \to 1$ iff $\dfrac{f-g}{g} = \dfrac{h}{g} \to 0$ iff $h = o(g)$. This holds pointwise for each $x$, so the equivalence is exact.
