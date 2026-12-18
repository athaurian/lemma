---
id: "dm1-notes-mcs-mit-c0264-q029"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 29
question_label: "7.29"
points: null
language: "en"
topics:
  - "propositional-logic"
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 288-289 / book pp. 280-281)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed second example reads G := P with G_f = False, which is self-contradictory: P is False-decreasing. The problem statement is transcribed verbatim as printed."
---

## Problem

A class of propositional formulas called the Multivariable AND-OR (MVAO) formulas are defined recursively as follows:

Definition. Base cases: A single propositional variable, and the constants True and False are MVAO formulas.

Constructor cases: If $G, H \in \text{MVAO}$, then $(G \text{ AND } H)$ and $(G \text{ OR } H)$ are MVAO's.

For example,
$$((P \text{ OR } Q) \text{ AND } P) \text{ OR } ((R \text{ AND True}) \text{ OR } (Q \text{ OR False}))$$
is a MVAO.

Definition. A propositional formula $G$ is False-decreasing when substituting the constant False for some occurrences of its variables makes the formula "more false." More precisely, if $G_f$ is the result of replacing some occurrences of variables in $G$ by False, then any truth assignment that makes $G$ false also makes $G_f$ false.

For example, the formula consisting of a single variable $P$ is False-decreasing since $P_f$ is the formula False. The formula $G := P$ is not False-decreasing since $G_f$ is the formula False which is true even under a truth assignment where $G$ is false.

Prove by structural induction that every MVAO formula $F$ is False-decreasing.

## Hint

For each constructor, a truth assignment making the compound formula false makes at least one (for AND) or both (for OR) subformulas false, and the induction hypothesis applies to the subformulas whose variables were replaced.

## Solution

The precise claim to prove by structural induction: for every MVAO formula $G$ and every $G_f$ obtained by replacing some occurrences of variables in $G$ by False, every truth assignment $\sigma$ with $\sigma(G) = F$ also has $\sigma(G_f) = F$.

Base cases:
- $G$ is a single variable $P$. Either no occurrence is replaced, so $G_f = P$, or $G_f = \text{False}$. If $G_f = P$, $\sigma(G_f) = \sigma(G) = F$. If $G_f = \text{False}$, $\sigma(G_f) = F$ trivially.
- $G = \text{True}$: there are no variables, $G_f = \text{True}$, and no assignment makes True false (vacuous).
- $G = \text{False}$: $G_f = \text{False}$.

Constructor cases:
- $G = (H \text{ AND } K)$. Then $G_f = (H_f \text{ AND } K_f)$ where $H_f, K_f$ replace some occurrences in $H, K$. If $\sigma(G) = F$, then $\sigma(H) = F$ or $\sigma(K) = F$. Say $\sigma(H) = F$; by the induction hypothesis $\sigma(H_f) = F$, so $\sigma(G_f) = F$. The other case is symmetric.
- $G = (H \text{ OR } K)$. If $\sigma(G) = F$, then both $\sigma(H) = F$ and $\sigma(K) = F$, so by the induction hypothesis $\sigma(H_f) = \sigma(K_f) = F$ and hence $\sigma(G_f) = F$.

By structural induction, every MVAO formula is False-decreasing.
