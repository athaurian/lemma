---
id: "dm1-notes-mcs-mit-c0111-q036"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 36
question_label: "4.36"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 142)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R: A \to B$ and $S: B \to C$ be binary relations such that $S \circ R$ is a bijection and $|A| = 2$.

Give an example of such $R, S$ where neither $R$ nor $S$ is a function. Indicate exactly which properties---total, surjection, function, and injection---your examples of $R$ and $S$ have.

Hint: Let $|B| = 4$.

## Hint

Since $|A| = 2$, a bijection $S \circ R$ from $A$ to $C$ forces $|C| = 2$ and exactly one arrow out of each $a$, landing on one $c$ each. Let $R$ send one $a$ to two elements of $B$ and let $S$ collapse several elements of $B$ onto $c_1$, with the second $a$ routed cleanly to $c_2$.

## Solution

Let $A = \{a_1, a_2\}$, $B = \{b_1, b_2, b_3, b_4\}$ and $C = \{c_1, c_2\}$, and define
$$
R = \boxed{\{(a_1, b_1), (a_1, b_3), (a_2, b_2)\}}, \qquad
S = \boxed{\{(b_1, c_1), (b_2, c_2), (b_3, c_1), (b_4, c_1), (b_4, c_2)\}}.
$$

Then $S \circ R = \{(a_1, c_1), (a_2, c_2)\}$, a bijection from $A$ to $C$. Neither relation is a function: $a_1$ has two arrows out under $R$, and $b_4$ has two arrows out under $S$.

Properties:

| relation | total | surjection | function | injection |
| --- | --- | --- | --- | --- |
| $R$ | yes | no ($b_4$ is not hit) | no | yes (each $b_i$ receives at most one arrow) |
| $S$ | yes | yes ($c_1$ and $c_2$ are hit) | no | no ($c_1$ receives three arrows) |

## Rubric Notes

(No rubric exists for this unit.)
