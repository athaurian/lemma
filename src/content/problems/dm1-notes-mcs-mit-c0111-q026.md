---
id: "dm1-notes-mcs-mit-c0111-q026"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 26
question_label: "4.26"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 136)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$, $B$ and $C$ be nonempty sets, and let $f: B \to C$ and $g: A \to B$ be functions. Let $h \triangleq f \circ g$ be the composition function of $f$ and $g$, namely, the function with domain $A$ and codomain $C$ such that $h(x) = f(g(x))$.

(a) Prove that if $h$ is surjective and $f$ is total and injective, then $g$ must be surjective.

Hint: contradiction.

(b) Suppose that $h$ is injective and $f$ is total. Prove that $g$ must be injective and provide a counterexample showing how this claim could fail if $f$ was not total.

## Hint

For (a), let $b \in B$ and use that $f(b) = h(a)$ for some $a$, then injectivity of $f$. For (b), if $g(a_1) = g(a_2)$ then $h(a_1) = h(a_2)$. For the counterexample, make $f$ undefined exactly where $g$ collapses two elements.

## Solution

(a) Let $b \in B$. Since $f$ is total, $f(b) \in C$ is defined. Since $h$ is surjective, $f(b) = h(a) = f(g(a))$ for some $a \in A$. Since $f$ is injective, $b = g(a)$. So every $b \in B$ is in the range of $g$, that is, $g$ is surjective.

(b) Suppose $g(a_1) = g(a_2)$ for $a_1, a_2 \in A$. Since $f$ is total, $f(g(a_1))$ and $f(g(a_2))$ are defined and equal, that is, $h(a_1) = h(a_2)$. Since $h$ is injective, $a_1 = a_2$. So $g$ is injective.

Counterexample when $f$ is not total: let $A = \{0, 1\}$, $B = \{0\}$, $C = \{0\}$, let $g$ be the constant function $g(0) = g(1) = 0$, and let $f$ be the partial function with $f(0)$ undefined. Then $h = f \circ g$ is the empty function, which is injective (it never takes two equal values at distinct arguments), while $g$ is not injective. Note that $g$ is total and $f$ is injective where defined.

## Rubric Notes

(No rubric exists for this unit.)
