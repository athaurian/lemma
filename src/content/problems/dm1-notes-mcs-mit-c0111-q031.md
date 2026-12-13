---
id: "dm1-notes-mcs-mit-c0111-q031"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 31
question_label: "4.31"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0111-q031.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 139-140)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

Let $A$ be the set containing the five sets: $\{a\}, \{b, c\}, \{b, d\}, \{a, e\}, \{e, f\}$, and let $B$ be the set containing the three sets: $\{a, b\}, \{b, c, d\}, \{e, f\}$. Let $R$ be the "is subset of" binary relation from $A$ to $B$ defined by the rule:
$$X \mathrel{R} Y \text{ IFF } X \subseteq Y.$$

(a) Fill in the arrows so the following figure describes the graph of the relation, $R$:

| $A$ | arrows | $B$ |
| --- | --- | --- |
| $\{a\}$ | | $\{a, b\}$ |
| $\{b, c\}$ | | $\{b, c, d\}$ |
| $\{b, d\}$ | | $\{e, f\}$ |
| $\{a, e\}$ | | |
| $\{e, f\}$ | | |

(b) Circle the properties below possessed by the relation $R$:

function \quad total \quad injective \quad surjective \quad bijective

(c) Circle the properties below possessed by the relation $R^{-1}$:

function \quad total \quad injective \quad surjective \quad bijective

## Hint

$X \mathrel{R} Y$ exactly when every element of $X$ is an element of $Y$. Check each of the fifteen pairs. For the properties, count the arrows out of each element of $A$ and into each element of $B$, remembering that $R^{-1}$ is $R$ with the arrows reversed.

## Solution

(a) The pairs in $R$ are
$$\boxed{\{a\} \mathrel{R} \{a, b\}, \quad \{b, c\} \mathrel{R} \{b, c, d\}, \quad \{b, d\} \mathrel{R} \{b, c, d\}, \quad \{e, f\} \mathrel{R} \{e, f\}},$$
and no others: $\{a, e\}$ is a subset of none of the three sets in $B$, and $\{b, c\}$, $\{b, d\}$ are not subsets of $\{a, b\}$ or $\{e, f\}$.

![Relation R from A to B](/diagrams/dm1-notes-mcs-mit-c0111-q031-fig1.svg)

(b) $R$ is a function ($[\le 1\ \text{out}]$, no element of $A$ has two arrows) and surjective ($[\ge 1\ \text{in}]$, each of the three elements of $B$ receives an arrow). It is not total ($\{a, e\}$ has no arrow), not injective ($\{b, c, d\}$ receives two arrows) and hence not bijective.

(c) $R^{-1}$ is total ($[\ge 1\ \text{out}]$, every element of $B$ has an arrow) and injective ($[\le 1\ \text{in}]$, no element of $A$ receives two arrows). It is not a function ($\{b, c, d\}$ has two arrows out), not surjective ($\{a, e\}$ receives no arrow) and hence not bijective.

## Rubric Notes

(No rubric exists for this unit.)
