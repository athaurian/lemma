---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q160"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 34
question_label: "34"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

34. Suppose that $g$ is a function from $A$ to $B$ and $f$ is a function from $B$ to $C$. Prove each of these statements.

a) If $f \circ g$ is onto, then $f$ must also be onto.

b) If $f \circ g$ is one-to-one, then $g$ must also be one-to-one.

c) If $f \circ g$ is a bijection, then $g$ is onto if and only if $f$ is one-to-one.

## Hint

Use $(f \circ g)(a) = f(g(a))$. For (a) any $c$ has a preimage $a$; then $g(a)$ is a preimage of $c$ under $f$. For (c) use the bijectivity of $f \circ g$ in both directions of the iff.

## Solution

a) Let $c \in C$. Since $f \circ g$ is onto, there is $a \in A$ with $f(g(a)) = c$. Then $b = g(a) \in B$ satisfies $f(b) = c$, so $f$ is onto.

b) Suppose $g(x) = g(y)$ for $x, y \in A$. Then $(f \circ g)(x) = f(g(x)) = f(g(y)) = (f \circ g)(y)$, and since $f \circ g$ is one-to-one, $x = y$. Hence $g$ is one-to-one.

c) Assume $f \circ g$ is a bijection (so it is one-to-one and onto).

($\Rightarrow$) Suppose $g$ is onto and let $f(x) = f(y)$ for $x, y \in B$. Since $g$ is onto, $x = g(a)$ and $y = g(b)$ for some $a, b \in A$. Then $(f \circ g)(a) = f(x) = f(y) = (f \circ g)(b)$, so $a = b$ (injectivity) and $x = y$. Hence $f$ is one-to-one.

($\Leftarrow$) Suppose $f$ is one-to-one and let $b \in B$. Then $f(b) \in C$, and since $f \circ g$ is onto there is $a \in A$ with $f(g(a)) = f(b)$. Since $f$ is one-to-one, $g(a) = b$. Hence $g$ is onto.
