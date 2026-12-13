---
id: "dm1-notes-mcs-mit-c0111-q025"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 25
question_label: "4.25"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 135-136)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $f: A \to B$ and $g: B \to C$ be functions.

(a) Prove that if the composition $g \circ f$ is a bijection, then $f$ is a total injection and $g$ is a surjection.

(b) Show there is a total injection $f$ and a bijection, $g$, such that $g \circ f$ is not a bijection.

## Hint

For (a), if $g(f(a))$ is defined then $f(a)$ is defined, and if $g(f(a_1)) = g(f(a_2))$ then $a_1 = a_2$. For $g$ surjective, every $c$ is $g(f(a))$ for some $a$. For (b), use a singleton $A$ and a larger codomain $C$.

## Solution

(a) Since $g \circ f$ is a bijection, it is total, so $g(f(a))$ is defined for every $a \in A$. This forces $f(a)$ to be defined for every $a$, so $f$ is total. It is injective: if $f(a_1) = f(a_2)$, then $g(f(a_1)) = g(f(a_2))$, and injectivity of $g \circ f$ gives $a_1 = a_2$. Finally $g$ is surjective: for $c \in C$, surjectivity of $g \circ f$ gives $a$ with $g(f(a)) = c$, so $c$ is in the range of $g$.

(b) Take $A = \{0\}$, $B = \{0, 1\}$, $C = \{0, 1\}$, define $f(0) = 0$ (total and injective) and let $g$ be the identity on $B$, which is a bijection. Then $g \circ f: A \to C$ has image $\{0\} \ne C$, so it is not surjective and hence not a bijection.

## Rubric Notes

(No rubric exists for this unit.)
