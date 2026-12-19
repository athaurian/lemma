---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q59"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 59
question_label: "9.6 #59"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

59. Show that a poset is well-ordered if and only if it is totally ordered and well-founded.

## Hint

For the forward direction, a two-element subset has a least element, and an infinite descending chain leaves a nonempty subset without a least element. For the converse, in a total order a minimal element of a subset is its least element.

## Solution

$(\Rightarrow)$ Suppose $(S, \preceq)$ is well-ordered. It is totally ordered: for $x, y \in S$ the nonempty subset $\{x, y\}$ has a least element, so $x \preceq y$ or $y \preceq x$. It is well-founded: an infinite descending sequence $x_1 \succ x_2 \succ \cdots$ would give the nonempty subset $\{x_1, x_2, \ldots\}$ with no least element, since every $x_n$ has $x_{n+1}$ strictly below it.

$(\Leftarrow)$ Suppose $(S, \preceq)$ is totally ordered and well-founded. A well-founded poset has the property that every nonempty subset contains a minimal element: otherwise, starting from any element of the subset and choosing a strictly smaller one inside it at each step would produce an infinite descending sequence. In a total order a minimal element of a subset is its least element, because every element of the subset is comparable with it. Hence every nonempty subset has a least element and $S$ is well-ordered.
