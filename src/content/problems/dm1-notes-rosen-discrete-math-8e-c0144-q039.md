---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q039"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 39
question_label: "39"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 156)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

39. How many different elements does $A^n$ have when $A$ has $m$ elements and $n$ is a positive integer?

## Hint

An element of $A^n$ is an $n$-tuple of elements of $A$; each of the $n$ positions has $m$ independent choices.

## Solution

$A^n$ has $\boxed{m^n}$ elements: an element is an $n$-tuple $(a_1, \ldots, a_n)$ with $a_i \in A$, and there are $m$ choices at each of the $n$ positions, independently. (For $n = 1$ this gives $m^1 = m$, and for $n = 2$, $m^2$, consistent with Exercises 37 and 38.)
