---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q66"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 66
question_label: "2.5 #18"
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

Show that if $A$ and $B$ are sets $|A| = |B|$, then $|\mathcal{P}(A)| = |\mathcal{P}(B)|$.

## Hint

A bijection $f: A \to B$ acts on subsets: send $X \subseteq A$ to $f(X) \subseteq B$. Its inverse acts the same way for $f^{-1}$.

## Solution

Let $f: A \to B$ be a bijection. Define $F: \mathcal{P}(A) \to \mathcal{P}(B)$ by $F(X) = \{f(x) : x \in X\} = f(X)$. This is well defined since images of subsets are subsets.

$F$ is injective: if $f(X) = f(Y)$ then applying $f^{-1}$ gives $X = f^{-1}(f(X)) = f^{-1}(f(Y)) = Y$.

$F$ is surjective: for any $Y \subseteq B$, the set $X = f^{-1}(Y) \subseteq A$ satisfies $F(X) = f(f^{-1}(Y)) = Y$.

Hence $F$ is a one-to-one correspondence and $|\mathcal{P}(A)| = |\mathcal{P}(B)|$.
