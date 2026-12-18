---
id: "dm1-notes-mcs-mit-c0264-q013"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 13
question_label: "7.13"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 273-274 / book pp. 265-266)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Definition. The set RAF of rational functions of one real variable is the set of functions defined recursively as follows:

Base cases:

- The identity function, $\mathrm{id}(r) := r$ for $r \in \mathbb{R}$ (the real numbers), is an RAF,
- any constant function on $\mathbb{R}$ is an RAF.

Constructor cases: If $f, g$ are RAF's, then so is $f \sim g$, where $\sim$ is one of the operations

1. addition $+$,
2. multiplication $\cdot$ or
3. division $/$.

(a) Describe how to construct functions $e, f, g \in \text{RAF}$ such that
$$
e \circ (f + g) \ne (e \circ f) + (e \circ g). \tag{7.55}
$$

(b) Prove that for all real-valued functions $e, f, g$ (not just those in RAF):
$$
(e \sim f) \circ g = (e \circ g) \sim (f \circ g), \tag{7.56}
$$
Hint: $(e \sim f)(x) := e(x) \sim f(x)$.

(c) Let predicate $P(h)$ be the following predicate on functions $h \in \text{RAF}$:
$$P(h) := \forall g \in \text{RAF}: h \circ g \in \text{RAF}.$$
Prove by structural induction on the definition of RAF that $P(h)$ holds for all $h \in \text{RAF}$.
Make sure to indicate explicitly

- each of the base cases, and
- each of the constructor cases.

## Hint

(a) Try $e(x) = x^2$ with $f = g = \mathrm{id}$. (b) Evaluate both sides at an arbitrary $x$. (c) In the constructor case apply (b) to $(f \sim k) \circ g$.

## Solution

(a) Take $e(x) = x^2 = x \cdot x$, $f(x) = x$ and $g(x) = x$: all are RAF's (identity and products). Then
$$e \circ (f+g) = (2x)^2 = 4x^2, \qquad (e \circ f) + (e \circ g) = x^2 + x^2 = 2x^2,$$
which differ, for instance at $x = 1$.

(b) For every $x$,
$$\big((e \sim f) \circ g\big)(x) = (e \sim f)(g(x)) = e(g(x)) \sim f(g(x)) = \big((e \circ g) \sim (f \circ g)\big)(x).$$

(c) Structural induction on $h \in \text{RAF}$.

Base case $h = \mathrm{id}$: for any $g \in \text{RAF}$, $\mathrm{id} \circ g = g \in \text{RAF}$.

Base case $h$ a constant $c$: for any $g \in \text{RAF}$, $(c \circ g)(x) = c$, which is a constant function and hence an RAF.

Constructor case $h = f \sim k$ with $f, k \in \text{RAF}$. The induction hypothesis gives $P(f)$ and $P(k)$, so for any $g \in \text{RAF}$, $f \circ g \in \text{RAF}$ and $k \circ g \in \text{RAF}$. By (b),
$$(f \sim k) \circ g = (f \circ g) \sim (k \circ g),$$
which is an RAF by the constructor case of the definition of RAF applied to $f \circ g$ and $k \circ g$.

By structural induction, $P(h)$ holds for all $h \in \text{RAF}$.
