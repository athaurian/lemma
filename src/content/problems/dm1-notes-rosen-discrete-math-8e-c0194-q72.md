---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q72"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 72
question_label: "2.5 #24"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
has_diagram: false
---

## Problem

Show that there is no infinite set $A$ such that $|A| < |\mathbb{Z}^+| = \aleph_0$.

## Hint

An infinite set contains a countably infinite subset (Exercise 23), which forces $\aleph_0 \le |A|$.

## Solution

Suppose $A$ is infinite and $|A| < |\mathbb{Z}^+| = \aleph_0$. By Exercise 23, $A$ contains a countably infinite subset $T$. Since $T \subseteq A$, Exercise 12 gives $|T| \le |A|$, that is, $\aleph_0 \le |A|$. This contradicts $|A| < \aleph_0$. Hence no such infinite set exists.
