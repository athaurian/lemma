---
id: "dm1-notes-mcs-mit-c0111-q040"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 40
question_label: "4.40"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 143)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R: A \to B$ be a binary relation. Use an arrow counting argument to prove the following generalization of the Mapping Rule 1.

Lemma. If $R$ is a function, and $X \subseteq A$, then
$$|X| \ge |R(X)|.$$

## Hint

Count the arrows that start in $X$. Each element of $X$ contributes at most one arrow because $R$ is a function, and every element of $R(X)$ receives at least one such arrow.

## Solution

Let $E_X$ be the set of arrows of $R$ whose tail lies in $X$:
$$E_X = \{(x, b) \in R \mid x \in X\}.$$

- Each $x \in X$ contributes at most one arrow to $E_X$, because $R$ is a function $[\le 1\ \text{out}]$. Hence $|E_X| \le |X|$.
- Every $b \in R(X)$ is the target of at least one arrow in $E_X$, by definition of the image. Since each arrow has one target, the targets of $E_X$ cover $R(X)$, so $|R(X)| \le |E_X|$.

Combining the two inequalities, $|R(X)| \le |E_X| \le |X|$, that is, $|X| \ge |R(X)|$.

## Rubric Notes

(No rubric exists for this unit.)
