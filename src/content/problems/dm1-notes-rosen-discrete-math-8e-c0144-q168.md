---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q168"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 42
question_label: "42"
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

42. Let $f$ be a function from the set $A$ to the set $B$. Let $S$ and $T$ be subsets of $A$. Show that

a) $f(S \cup T) = f(S) \cup f(T)$.

b) $f(S \cap T) \subseteq f(S) \cap f(T)$.

## Hint

Chase elements: $y \in f(X)$ means $y = f(x)$ for some $x \in X$. For (b), an element of $f(S \cap T)$ comes from an element lying in both $S$ and $T$.

## Solution

a) ($\subseteq$) If $y \in f(S \cup T)$, then $y = f(x)$ with $x \in S$ or $x \in T$; hence $y \in f(S)$ or $y \in f(T)$. ($\supseteq$) If $y \in f(S) \cup f(T)$, say $y = f(x)$ with $x \in S$ (the other case is symmetric); since $S \subseteq S \cup T$, $y \in f(S \cup T)$.

b) If $y \in f(S \cap T)$, then $y = f(x)$ for some $x \in S \cap T$. Since $x \in S$, $y \in f(S)$; since $x \in T$, $y \in f(T)$. Hence $y \in f(S) \cap f(T)$.
