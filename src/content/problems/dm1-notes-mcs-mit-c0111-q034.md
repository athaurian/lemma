---
id: "dm1-notes-mcs-mit-c0111-q034"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 34
question_label: "4.34"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 142)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if relation $R: A \to B$ is a total injection, $[\ge 1\ \text{out}], [\le 1\ \text{in}]$, then
$$R^{-1} \circ R = \operatorname{Id}_A,$$
where $\operatorname{Id}_A$ is the identity function on $A$.

(A simple argument in terms of "arrows" will do the job.)

## Hint

Show the two containments. For $\subseteq$, two arrows into the same target are impossible because $R$ is injective. For $\supseteq$, every element of $A$ has an arrow out because $R$ is total.

## Solution

Recall that $a \mathrel{(R^{-1} \circ R)} c$ iff for some $b \in B$, $a \mathrel{R} b$ and $c \mathrel{R} b$.

$(\subseteq)$ Suppose $a \mathrel{(R^{-1} \circ R)} c$. Then there is $b$ with $a \mathrel{R} b$ and $c \mathrel{R} b$. Since $R$ is injective $[\le 1\ \text{in}]$, the two arrows into $b$ coincide, so $a = c$. Hence $(a, c) \in \operatorname{Id}_A$.

$(\supseteq)$ Let $a \in A$. Since $R$ is total, there is $b$ with $a \mathrel{R} b$. Then $a \mathrel{R} b$ and $a \mathrel{R} b$ together give $a \mathrel{(R^{-1} \circ R)} a$. Hence $(a, a) \in R^{-1} \circ R$.

Both containments give $R^{-1} \circ R = \operatorname{Id}_A$.

## Rubric Notes

(No rubric exists for this unit.)
