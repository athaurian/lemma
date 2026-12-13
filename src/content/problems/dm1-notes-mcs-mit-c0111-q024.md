---
id: "dm1-notes-mcs-mit-c0111-q024"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 24
question_label: "4.24"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0111-q024.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 135)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R: A \to B$ be a binary relation. Each of the following formulas expresses the fact that $R$ has a familiar relational "arrow" property such as being surjective or being a function.

Identify the relational property expressed by each of the following relational expressions. Explain your reasoning.

(a) $R \circ R^{-1} \subseteq \operatorname{Id}_B$

(b) $R^{-1} \circ R \subseteq \operatorname{Id}_A$

(c) $R^{-1} \circ R \supseteq \operatorname{Id}_A$

(d) $R \circ R^{-1} \supseteq \operatorname{Id}_B$

## Hint

Recall that $a \mathrel{(R \circ S)} c$ means that for some $b$, $a \mathrel{S} b$ and $b \mathrel{R} c$. So $a \mathrel{(R \circ R^{-1})} c$ means that $a$ and $c$ share a preimage under $R$, and $a \mathrel{(R^{-1} \circ R)} c$ means that they share an image.

## Solution

(a) $R \circ R^{-1} \subseteq \operatorname{Id}_B$: if $a \mathrel{(R \circ R^{-1})} c$, then for some $b$, $b \mathrel{R} a$ and $b \mathrel{R} c$, so $a = c$ is required exactly when no $b$ has two arrows out. This is the function property $\boxed{[\le 1\ \text{out}]}$.

(b) $R^{-1} \circ R \subseteq \operatorname{Id}_A$: if $a \mathrel{(R^{-1} \circ R)} c$, then for some $b$, $a \mathrel{R} b$ and $c \mathrel{R} b$, so $a = c$ is required exactly when no $b$ receives two arrows. This is the injection property $\boxed{[\le 1\ \text{in}]}$.

(c) $R^{-1} \circ R \supseteq \operatorname{Id}_A$: for every $a$ there must be $b$ with $a \mathrel{R} b$ and $b \mathrel{R^{-1}} a$, that is, every $a$ has an arrow out. This is the total property $\boxed{[\ge 1\ \text{out}]}$.

(d) $R \circ R^{-1} \supseteq \operatorname{Id}_B$: for every $b$ there must be $a$ with $b \mathrel{R^{-1}} a$ and $a \mathrel{R} b$, that is, every $b$ has an arrow in. This is the surjection property $\boxed{[\ge 1\ \text{in}]}$.

## Rubric Notes

(No rubric exists for this unit.)
