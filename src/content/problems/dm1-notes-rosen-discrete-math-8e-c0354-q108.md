---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q108"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 23
question_label: "23"
points: null
language: "en"
topics:
  - "strong-induction"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0354-q102

has_diagram: false
has_illegible: false
---

## Problem

Let $E(n)$ be the statement that in a triangulation of a simple polygon with $n$ sides, at least one of the triangles in the triangulation has two sides bordering the exterior of the polygon.

a) Explain where a proof using strong induction that $E(n)$ is true for all integers $n \ge 4$ runs into difficulties.

b) Show that we can prove that $E(n)$ is true for all integers $n \ge 4$ by proving by strong induction the stronger statement $T(n)$ for all integers $n \ge 4$, which states that in every triangulation of a simple polygon, at least two of the triangles in the triangulation have two sides bordering the exterior of the polygon.

## Hint

In (a), splitting along a diagonal gives one guaranteed triangle per part, but each may spend a side on the shared diagonal, leaving no triangle with two exterior sides. In (b) two guaranteed triangles per part survive: at most two can touch the shared diagonal, and the argument is in Exercise 17.

## Solution

**a)** The difficulty: split the polygon along a diagonal $d$ into parts with $s$ and $t$ sides. The inductive hypothesis gives one ear triangle in each part, but an ear in a part may have one of its two exterior sides on $d$. Both guaranteed ears could then use $d$, so neither would necessarily have two sides on the exterior of the whole polygon. The hypothesis gives no control over which ear is returned.

**b)** The stronger statement $T(n)$ is exactly the claim proved in Exercise 17: in every triangulation of a simple polygon with $n \ge 4$ sides, at least two triangles have two sides bordering the exterior. There the two ears per part are counted: a part with $m \ge 4$ sides contributes two ears, and the shared diagonal can spoil at most one of them per part, while a triangular part contributes its whole triangle with two exterior sides. Since $T(n)$ implies $E(n)$, the statement is proved.
