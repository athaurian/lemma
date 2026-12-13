---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q159"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 33
question_label: "33"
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

33. Suppose that $g$ is a function from $A$ to $B$ and $f$ is a function from $B$ to $C$.

a) Show that if both $f$ and $g$ are one-to-one functions, then $f \circ g$ is also one-to-one.

b) Show that if both $f$ and $g$ are onto functions, then $f \circ g$ is also onto.

## Hint

Recall $(f \circ g)(a) = f(g(a))$. For (a) peel the equalities off one function at a time; for (b) build a preimage for an arbitrary $c \in C$ in two steps.

## Solution

a) Suppose $(f \circ g)(x) = (f \circ g)(y)$, i.e. $f(g(x)) = f(g(y))$. Since $f$ is one-to-one, $g(x) = g(y)$. Since $g$ is one-to-one, $x = y$. Hence $f \circ g$ is one-to-one.

b) Let $c \in C$. Since $f$ is onto, there is $b \in B$ with $f(b) = c$. Since $g$ is onto, there is $a \in A$ with $g(a) = b$. Then $(f \circ g)(a) = f(g(a)) = f(b) = c$. Hence $f \circ g$ is onto.
