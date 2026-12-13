---
id: "dm1-notes-mcs-mit-c0111-q018"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 18
question_label: "4.18"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 133)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For a binary relation $R: A \to B$, some properties of $R$ can be determined from just the arrows of $R$, that is, from $\operatorname{graph}(R)$, and others require knowing if there are elements in the domain $A$ or the codomain $B$ that don't show up in $\operatorname{graph}(R)$. For each of the following possible properties of $R$, indicate whether it is always determined by

1. $\operatorname{graph}(R)$ alone,
2. $\operatorname{graph}(R)$ and $A$ alone,
3. $\operatorname{graph}(R)$ and $B$ alone,
4. all three parts of $R$.

Properties:

(a) surjective

(b) injective

(c) total

(d) function

(e) bijection

## Hint

Which of the five arrow properties mention only "arrows in", only "arrows out", or both? A property that constrains every element of $A$ needs $A$; one that constrains every element of $B$ needs $B$.

## Solution

The five arrow properties are: function $[\le 1 \text{ out}]$, injective $[\le 1 \text{ in}]$, total $[\ge 1 \text{ out}]$, surjective $[\ge 1 \text{ in}]$, bijective (all of them).

(a) surjective: 3. It says every element of the codomain $B$ has at least one arrow in, so the elements of $B$ must be known, but $A$ is not needed.

(b) injective: 1. It says no element receives two arrows, a condition on the arrows alone.

(c) total: 2. It says every element of the domain $A$ has at least one arrow out, so $A$ must be known, but $B$ is not needed.

(d) function: 1. It says no element sends two arrows, a condition on the arrows alone.

(e) bijection: 4. It combines total (needs $A$) and surjective (needs $B$) with injective and function, so all three parts of $R$ are needed.

## Rubric Notes

(No rubric exists for this unit.)
