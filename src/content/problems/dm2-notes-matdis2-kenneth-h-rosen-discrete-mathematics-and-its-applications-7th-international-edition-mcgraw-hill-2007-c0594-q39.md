---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q39"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 39
question_label: "Exercise 39"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 603 / book p. 582)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be the relation on the set of people with doctorates such that $(a,b) \in R$ if and only if $a$ was the thesis advisor of $b$. When is an ordered pair $(a,b)$ in $R^2$? When is an ordered pair $(a,b)$ in $R^n$, when $n$ is a positive integer? (Assume that every person with a doctorate has a thesis advisor.)

## Hint

$R^n$ records chains of $n$ advisor links. For $R^2$, the middle person is an advisor of $b$ who was advised by $a$.

## Solution

$(a,b) \in R^2$ iff there is a person $c$ with $(a,c) \in R$ and $(c,b) \in R$: $a$ was the thesis advisor of $c$, and $c$ was the thesis advisor of $b$. In other words, $a$ is the "academic grandparent" of $b$, the advisor of $b$'s advisor.

In general, $(a,b) \in R^n$ iff there are people $x_1, \dots, x_{n-1}$ such that

$$a \to x_1 \to x_2 \to \cdots \to x_{n-1} \to b$$

is a chain of advisor links, that is, $a$ is an academic ancestor of $b$ at $n$ generations. Because every doctorate holder has an advisor, the chain can always be extended backwards, but not necessarily forwards.