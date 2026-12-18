---
id: "dm1-notes-mcs-mit-c0613-q35"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 35
question_label: "14.35"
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
  - "md_01/refs/mcs_mit.pdf (p. 659)"
has_diagram: false
---

## Problem

(a) Prove that the relation $R$ on functions such that $f\,R\,g$ iff $f = o(g)$ is a strict partial order.

(b) Describe two functions $f, g$ that are incomparable under big Oh:

$$f \ne O(g) \ \text{AND}\ g \ne O(f).$$

Conclude that $R$ is not a linear order. How about three such functions?

## Hint

For (a) show irreflexivity ($f/f=1$) and transitivity (multiply the two ratios). For (b) make one function's ratio to the other oscillate between values that go to 0 and values that go to infinity.

## Solution

(a) Irreflexive: $f/f = 1$, which does not tend to 0, so $f\,R\,f$ never occurs. Transitive: if $f=o(g)$ and $g=o(h)$, then $f/h = (f/g)(g/h) \to 0\cdot 0 = 0$, so $f=o(h)$. An irreflexive and transitive relation is a strict partial order (it is asymmetric because $f\,R\,g$ and $g\,R\,f$ would force $f\,R\,f$).

(b) Two functions: $f(n)=n$ and

$$g(n) = \begin{cases} n^2 & n \text{ even}\\ 1 & n \text{ odd}\end{cases}$$

Along odd $n$, $f/g = n \to \infty$, so $f \ne O(g)$. Along even $n$, $g/f = n \to \infty$, so $g \ne O(f)$. Thus $f$ and $g$ are incomparable under big Oh, and the $O$ relation is not a linear order.

Three functions: add

$$h(n) = \begin{cases} 1 & n \text{ even}\\ n^2 & n \text{ odd}\end{cases}$$

Then $h$ is incomparable with both $f$ and $g$: $h/f$ and $f/h$ are unbounded on opposite parities, and $h/g$ oscillates between $n^2$ and $1/n^2$.
