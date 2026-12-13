---
id: "dm1-notes-mcs-mit-c0111-q016"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 16
question_label: "4.16"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0111-q016.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 132)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The inverse $R^{-1}$ of a binary relation $R$ from $A$ to $B$ is the relation from $B$ to $A$ defined by:
$$b \mathrel{R^{-1}} a \text{ iff } a \mathrel{R} b.$$
In other words, you get the diagram for $R^{-1}$ from $R$ by "reversing the arrows" in the diagram describing $R$. Now many of the relational properties of $R$ correspond to different properties of $R^{-1}$. For example, $R$ is total iff $R^{-1}$ is a surjection.

Fill in the remaining entries is this table:

| $R$ is | iff | $R^{-1}$ is |
| --- | --- | --- |
| total | | a surjection |
| a function | | |
| a surjection | | |
| an injection | | |
| a bijection | | |

Hint: Explain what's going on in terms of "arrows" from $A$ to $B$ in the diagram for $R$.

## Hint

Reversing the arrows swaps "in" and "out": an arrow out of an element of $A$ becomes an arrow into it in $R^{-1}$, and an arrow into an element of $B$ becomes an arrow out of it.

## Solution

Reversing the arrows exchanges the roles of $A$ and $B$, and turns the property "at most one arrow out" into "at most one arrow in" and "at least one arrow out" into "at least one arrow in". So

| $R$ is | iff | $R^{-1}$ is |
| --- | --- | --- |
| total | iff | a surjection |
| a function | iff | an injection |
| a surjection | iff | total |
| an injection | iff | a function |
| a bijection | iff | a bijection |

For example, $R$ is a function when every element of $A$ has at most one arrow out, which is the same as saying that every element of $A$ has at most one arrow in in $R^{-1}$, that is, $R^{-1}$ is an injection. The other rows are identical with the roles of "in" and "out" exchanged, and the bijection row combines the function and surjection rows.

## Rubric Notes

(No rubric exists for this unit.)
