---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q77"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 77
question_label: "2.5 #29"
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

Show that the set of all finite bit strings is countable.

## Hint

Group strings by length. Each group is finite, and a countable union of finite sets is countable.

## Solution

For each $n \ge 0$, the set $\{0,1\}^n$ of bit strings of length $n$ has exactly $2^n$ elements, so it is finite. The set of all finite bit strings is

$$
\bigcup_{n \ge 0} \{0,1\}^n,
$$

a countable union of finite sets, hence countable (Exercise 27). It is infinite, so it is countably infinite.
