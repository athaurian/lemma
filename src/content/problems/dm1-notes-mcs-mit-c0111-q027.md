---
id: "dm1-notes-mcs-mit-c0111-q027"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 27
question_label: "4.27"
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

Let $A$, $B$ and $C$ be sets, and let $f: B \to C$ and $g: A \to B$ be functions. Let $h: A \to C$ be the composition $f \circ g$; that is, $h(x) \triangleq f(g(x))$ for $x \in A$. Prove or disprove the following claims:

(a) If $h$ is surjective, then $f$ must be surjective.

(b) If $h$ is surjective, then $g$ must be surjective.

(c) If $h$ is injective, then $f$ must be injective.

(d) If $h$ is injective and $f$ is total, then $g$ must be injective.

## Hint

Two of the claims are true and two have one-line counterexamples with small finite sets. To disprove a claim it is enough to give sets and functions where the hypothesis holds but the conclusion fails.

## Solution

(a) True. If $h$ is surjective, then for every $c \in C$ there is $a \in A$ with $c = h(a) = f(g(a))$, so $c$ is in the range of $f$. Hence $f$ is surjective.

(b) False. Let $A = \{0\}$, $B = \{0, 1\}$, $C = \{0\}$, $g(0) = 0$, $f(0) = f(1) = 0$. Then $h$ is surjective (its image is $\{0\} = C$), but $g$ is not surjective because $1$ is not in its range.

(c) False. Let $A = \{0\}$, $B = \{0, 1\}$, $C = \{0\}$, $g(0) = 0$, $f(0) = f(1) = 0$. Then $h(0) = 0$ is injective, but $f(0) = f(1)$ shows $f$ is not injective.

(d) True. If $g(a_1) = g(a_2)$, then $h(a_1) = f(g(a_1)) = f(g(a_2)) = h(a_2)$ (the values are defined because $f$ is total), and injectivity of $h$ gives $a_1 = a_2$. So $g$ is injective.

## Rubric Notes

(No rubric exists for this unit.)
