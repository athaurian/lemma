---
id: "dm1-notes-mcs-mit-c0111-q035"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 35
question_label: "4.35"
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

Let $R: A \to B$ be a binary relation.

(a) Prove that $R$ is a function iff $R \circ R^{-1} \subseteq \operatorname{Id}_B$.

Write similar containment formulas involving $R^{-1} \circ R$, $R \circ R^{-1}$, $\operatorname{Id}_A$, $\operatorname{Id}_B$ equivalent to the assertion that $R$ has each of the following properties. No proof is required.

(b) total.

(c) a surjection.

(d) a injection.

## Hint

Use the composition convention: $a \mathrel{(R \circ S)} c$ iff $a \mathrel{S} b$ and $b \mathrel{R} c$ for some $b$. So $a \mathrel{(R \circ R^{-1})} c$ means $a$ and $c$ share a preimage, and $a \mathrel{(R^{-1} \circ R)} c$ means they share an image.

## Solution

(a) $(\Rightarrow)$ If $R$ is a function and $a \mathrel{(R \circ R^{-1})} c$, then for some $b$, $b \mathrel{R} a$ and $b \mathrel{R} c$. A function has at most one arrow out of $b$, so $a = c$, that is, $(a, c) \in \operatorname{Id}_B$.

$(\Leftarrow)$ If $R \circ R^{-1} \subseteq \operatorname{Id}_B$ and $b \mathrel{R} a$, $b \mathrel{R} c$, then $a \mathrel{(R \circ R^{-1})} c$, so $a = c$. Hence $b$ has at most one arrow out and $R$ is a function.

(b) total: $\boxed{R^{-1} \circ R \supseteq \operatorname{Id}_A}$.

(c) a surjection: $\boxed{R \circ R^{-1} \supseteq \operatorname{Id}_B}$.

(d) an injection: $\boxed{R^{-1} \circ R \subseteq \operatorname{Id}_A}$.

## Rubric Notes

(No rubric exists for this unit.)
