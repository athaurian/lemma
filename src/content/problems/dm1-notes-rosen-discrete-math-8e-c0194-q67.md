---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q67"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 67
question_label: "2.5 #19"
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

Show that if $A, B, C$, and $D$ are sets with $|A| = |B|$ and $|C| = |D|$, then $|A \times C| = |B \times D|$.

## Hint

Combine the bijections on each coordinate: $(a, c) \mapsto (f(a), g(c))$.

## Solution

Let $f: A \to B$ and $g: C \to D$ be bijections. Define $H: A \times C \to B \times D$ by $H(a, c) = (f(a), g(c))$.

$H$ is injective: if $(f(a_1), g(c_1)) = (f(a_2), g(c_2))$ then $f(a_1) = f(a_2)$ and $g(c_1) = g(c_2)$, so $a_1 = a_2$ and $c_1 = c_2$.

$H$ is surjective: any $(b, d) \in B \times D$ equals $H(f^{-1}(b), g^{-1}(d))$.

So $H$ is a one-to-one correspondence and $|A \times C| = |B \times D|$.
