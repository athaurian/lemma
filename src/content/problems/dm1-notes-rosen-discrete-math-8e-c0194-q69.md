---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q69"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 69
question_label: "2.5 #21"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
has_diagram: false
---

## Problem

Show that if $A$, $B$, and $C$ are sets such that $|A| \le |B|$ and $|B| \le |C|$, then $|A| \le |C|$.

## Hint

Compose the two one-to-one functions.

## Solution

There are one-to-one functions $f: A \to B$ and $g: B \to C$. Their composition $g \circ f: A \to C$ is one-to-one: if $g(f(a_1)) = g(f(a_2))$, then $f(a_1) = f(a_2)$ since $g$ is one-to-one, and then $a_1 = a_2$ since $f$ is one-to-one. Hence $|A| \le |C|$.
