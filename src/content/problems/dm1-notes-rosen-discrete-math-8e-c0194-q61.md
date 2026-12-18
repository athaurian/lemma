---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q61"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 61
question_label: "2.5 #13"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 209)"
has_diagram: false
---

## Problem

Explain why the set $A$ is countable if and only if $|A| \le |\mathbb{Z}^+|$.

## Hint

One direction uses a bijection with $\mathbb{Z}^+$ or an injection for a finite set, the other direction lists a subset of $\mathbb{Z}^+$ in increasing order.

## Solution

($\Rightarrow$) If $A$ is finite with $n$ elements, $a_1, \dots, a_n$, map $a_k$ to $k$, which is one-to-one into $\mathbb{Z}^+$. If $A$ is countably infinite, there is a bijection $f: A \to \mathbb{Z}^+$ (Definition 3). In both cases $|A| \le |\mathbb{Z}^+|$.

($\Leftarrow$) Suppose $f: A \to \mathbb{Z}^+$ is one-to-one. Then $A$ is in bijection with its image $f(A) \subseteq \mathbb{Z}^+$. Any subset of $\mathbb{Z}^+$ is countable: list its elements in increasing order, which gives either a finite list or an infinite sequence indexed by $\mathbb{Z}^+$. Composing the two gives a bijection from $A$ to a finite set or to $\mathbb{Z}^+$, so $A$ is countable.
