---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q173"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 47
question_label: "47"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

47. Let $f$ be a function from $A$ to $B$. Let $S$ be a subset of $B$. Show that $f^{-1}(\overline{S}) = \overline{f^{-1}(S)}$.

## Hint

Here the first complement is taken in $B$ and the second in $A$. Chase an element $a \in A$.

## Solution

For $a \in A$:
$a \in f^{-1}(\overline{S}) \iff f(a) \in \overline{S} \iff f(a) \notin S \iff a \notin f^{-1}(S) \iff a \in \overline{f^{-1}(S)}$,
where the last complement is taken in $A$. Hence $f^{-1}(\overline{S}) = \overline{f^{-1}(S)}$.
