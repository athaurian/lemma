---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q049"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 49
question_label: "49"
points: null
language: "en"
topics:
  - "sets"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 156)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

49. The defining property of an ordered pair is that two ordered pairs are equal if and only if their first elements are equal and their second elements are equal. Surprisingly, instead of taking the ordered pair as a primitive concept, we can construct ordered pairs using basic notions from set theory. Show that if we define the ordered pair $(a, b)$ to be $\{\{a\}, \{a, b\}\}$, then $(a, b) = (c, d)$ if and only if $a = c$ and $b = d$. [Hint: First show that $\{\{a\}, \{a, b\}\} = \{\{c\}, \{c, d\}\}$ if and only if $a = c$ and $b = d$.]

## Hint

If $a = c$ and $b = d$ the two sets are visibly equal. For the converse, split into the cases $a = b$ and $a \ne b$: when $a = b$ the set $\{\{a\}, \{a, b\}\}$ collapses to a one-element set, and when $a \ne b$ it has two distinct elements, so you can match the singleton with the singleton.

## Solution

($\Leftarrow$) If $a = c$ and $b = d$, then $\{\{a\}, \{a, b\}\} = \{\{c\}, \{c, d\}\}$.

($\Rightarrow$) Suppose $\{\{a\}, \{a, b\}\} = \{\{c\}, \{c, d\}\}$.

Case $a = b$: then $\{\{a\}, \{a, b\}\} = \{\{a\}\}$, so the right-hand side is also $\{\{a\}\}$. Hence $\{c\} = \{a\}$ and $\{c, d\} = \{a\}$, giving $c = a$ and $d = a = b$.

Case $a \ne b$: then $\{a\} \ne \{a, b\}$ and the left side has exactly two elements, so the right side does too, and $\{c\} \ne \{c, d\}$. The unique singleton element on the left is $\{a\}$, so $\{a\}$ must equal the singleton element on the right: $\{a\} = \{c\}$, hence $a = c$. The remaining element then gives $\{a, b\} = \{c, d\}$, and since $a = c$, $b = d$.

In both cases $a = c$ and $b = d$, which proves $(a, b) = (c, d)$ if and only if $a = c$ and $b = d$.
