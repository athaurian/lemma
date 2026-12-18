---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q053"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 53
question_label: "53*"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 352)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use mathematical induction to show that $n$ people can divide a cake (where each person gets one or more separate pieces of the cake) so that the cake is divided fairly, that is, in the sense that each person thinks he or she got at least $(1/n)$th of the cake. [Hint: For the inductive step, take a fair division of the cake among the first $k$ people, have each person divide their share into what this person thinks are $k+1$ equal portions, and then have the $(k+1)$st person select a portion from each of the $k$ people. When showing this produces a fair division for $k+1$ people, suppose that person $k+1$ thinks that person $i$ got $p_i$ of the cake, where $\sum_{i=1}^{k} p_i = 1$.]

## Hint

Each of the first $k$ people keeps $k$ of $k+1$ equal portions of a share worth at least $1/k$ to them. Person $k+1$ picks their favorite portion from each share, so gets at least the average $p_i/(k+1)$ from person $i$'s share.

## Solution

Let $P(n)$ be the statement that $n$ people can divide a cake fairly.

**Basis step ($n = 1$).** The only person takes the whole cake.

**Inductive step.** Assume $P(k)$: there is a division among people $1, \ldots, k$ such that person $i$ values their share at $\ge 1/k$ of the cake (in their own estimation). Each of the $k$ people divides their share into $k+1$ portions that they consider equal. Person $k+1$ selects one portion from each of the $k$ shares, choosing from each share a portion of maximal value in their own estimation. This leaves $k$ portions for each of the first $k$ people, so person $i$ keeps $\frac{k}{k+1}$ of a share they value at $\ge \frac1k$, hence at least $\frac{k}{k+1} \cdot \frac1k = \frac{1}{k+1}$ of the cake in their estimation. For person $k+1$, let $p_i$ be the fraction of the cake they ascribe to person $i$'s share, so $p_1 + \cdots + p_k = 1$. The average value of person $i$'s $k+1$ portions is $\frac{p_i}{k+1}$, so the portion person $k+1$ selected from that share is worth at least $\frac{p_i}{k+1}$. In total person $k+1$ gets at least
$$\sum_{i=1}^{k} \frac{p_i}{k+1} = \frac{1}{k+1}$$
of the cake in their estimation. Hence $P(k+1)$ holds.

**Conclusion.** By mathematical induction, any number of people can divide a cake fairly.
