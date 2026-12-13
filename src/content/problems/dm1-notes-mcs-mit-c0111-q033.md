---
id: "dm1-notes-mcs-mit-c0111-q033"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 33
question_label: "4.33"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "predicate-logic"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 141)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $f: D \to D$ be a total function from some nonempty set $D$ to itself. In the following propositions, $x$ and $y$ are variables ranging over $D$, and $g$ is a variable ranging over total functions from $D$ to $D$. Indicate all of the propositions that are equivalent to the proposition that $f$ is an injection.

(i) $\forall x\, \forall y\colon x = y \text{ OR } f(x) \ne f(y)$

(ii) $\forall x\, \forall y\colon x = y \implies f(x) = f(y)$

(iii) $\forall x\, \forall y\colon x \ne y \implies f(x) \ne f(y)$

(iv) $\forall x\, \forall y\colon f(x) = f(y) \implies x = y$

(v) $\text{NOT}[\exists x\, \exists y\colon x \ne y \text{ AND } f(x) = f(y)]$

(vi) $\text{NOT}[\exists y\, \forall x\colon f(x) \ne y]$

(vii) $\exists g\, \forall x\colon g(f(x)) = x$

(viii) $\exists g\, \forall x\colon f(g(x)) = x$

## Hint

Write injectivity as "$f(x) = f(y)$ only when $x = y$" and compare each formula with it. For (vii) and (viii), think of $g$ as a left or right inverse of $f$, and remember that $D$ may be infinite.

## Solution

The equivalent propositions are (i), (iii), (iv), (v) and (vii).

- (i) is the contrapositive form "if $x \ne y$ then $f(x) \ne f(y)$", equivalent to injectivity. It also says the same as (iii).
- (iv) is the definition of injectivity, and (v) is its existential negation: there are no $x \ne y$ with equal values.
- (vii): if $f$ is injective, define $g$ on the range of $f$ by $g(f(x)) = x$ (well defined by injectivity) and set $g$ arbitrary elsewhere, possible because $D$ is nonempty. Then $g(f(x)) = x$ for all $x$. Conversely, if such a $g$ exists and $f(x_1) = f(x_2)$, then $x_1 = g(f(x_1)) = g(f(x_2)) = x_2$.

The others are not equivalent.

- (ii) holds for every function, injective or not.
- (vi) says $\forall y\, \exists x\colon f(x) = y$, which is surjectivity, not injectivity.
- (viii) says $f$ has a right inverse, which is equivalent to surjectivity: if $f(g(x)) = x$ then every $x$ is a value of $f$; conversely a right inverse exists for a surjection (with the axiom of choice). For a finite $D$, injective and surjective coincide, so (vi) and (viii) would also be equivalent there. For infinite $D$ they are not: $f(x) = e^x$ on $D = \mathbb{R}$ is injective but not surjective, so no such $g$ exists.

## Rubric Notes

(No rubric exists for this unit.)
