---
id: "dm1-notes-mcs-mit-c0264-q012"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 12
question_label: "7.12"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 273 / book p. 265)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The Arithmetic Trig Functions (Atrig's) are the set of functions of one real variable defined recursively as follows:

Base cases:

- The identity function $\mathrm{id}(x) := x$ is an Atrig,
- any constant function is an Atrig,
- the sine function is an Atrig,

Constructor cases:
If $f, g$ are Atrig's, then so are

1. $f + g$
2. $f \cdot g$
3. the composition $f \circ g$.

Prove by structural induction on this definition that if $f(x)$ is an Atrig, then so is $f' := df/dx$.

## Hint

Check the base cases, then push the derivative through $+$, $\cdot$ and $\circ$. For $\sin$ use $\sin' = \cos$ and $\cos x = \sin(x + \pi/2)$.

## Solution

We prove $P(f) :\iff f' \in \text{Atrig}$ by structural induction on $f$.

Base cases:
- $\mathrm{id}'(x) = 1$, a constant function.
- If $c$ is constant, $c' = 0$, a constant function.
- $\sin' = \cos$, and $\cos x = \sin(x + \pi/2)$. Since $x + \pi/2$ is the sum of the identity and a constant function, it is an Atrig, and $\cos = \sin \circ (x + \pi/2)$ is an Atrig by composition.

Constructor cases:
- $f + g$: $(f+g)' = f' + g'$, and $f', g'$ are Atrig's by induction hypothesis, so their sum is an Atrig.
- $f \cdot g$: $(fg)' = f'g + fg'$, an Atrig by induction hypothesis and closure under products and sums.
- $f \circ g$: $(f \circ g)' = (f' \circ g) \cdot g'$, an Atrig since $f', g'$ are Atrig's by induction hypothesis and Atrig's are closed under composition and products.

By structural induction, every Atrig has an Atrig derivative.
