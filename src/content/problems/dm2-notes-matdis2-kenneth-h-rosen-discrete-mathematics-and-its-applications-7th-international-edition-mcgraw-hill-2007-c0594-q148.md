---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q148"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 148
question_label: "Exercise 21"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be the relation on the set of all students containing the ordered pair $(a, b)$ if $a$ and $b$ are in at least one common class and $a \neq b$. When is $(a, b)$ in a) $R^2$? b) $R^3$? c) $R^{*}$?

## Hint

A pair belongs to $R^k$ when the two students are joined by a chain of $k$ classmate links.

## Solution

- $(a, b) \in R^2$ if and only if there is a student $c$ who shares a class with $a$ and shares a class with $b$. The two classes may differ. In words, $a$ and $b$ are joined by two classmate links.
- $(a, b) \in R^3$ if and only if there are students $c$ and $d$ with $a$ linked to $c$, $c$ linked to $d$, and $d$ linked to $b$, that is, a chain of three links.
- $(a, b) \in R^{*}$ if and only if there is a chain $a = s_0, s_1, \dots, s_k = b$ with $k \ge 1$ such that each consecutive pair shares a class, and consecutive students are distinct. Equivalently, $b$ is reachable from $a$ in the undirected graph whose edges join students that share a class, using at least one edge. In particular, $(a, a) \in R^{*}$ exactly when $a$ shares a class with at least one other student, because $R$ is symmetric.
