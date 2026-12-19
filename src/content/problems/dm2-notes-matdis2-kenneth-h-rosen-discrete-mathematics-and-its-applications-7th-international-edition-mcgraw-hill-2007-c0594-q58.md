---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q58"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 58
question_label: "Exercise 58"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 604 / book p. 583)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be a symmetric relation. Show that $R^n$ is symmetric for all positive integers $n$.

## Hint

$(a,b) \in R^n$ means there is a path $a = x_0, x_1, \dots, x_n = b$ of $n$ edges. Reverse it.

## Solution

Induction on $n$. For $n = 1$, $R$ is symmetric by hypothesis.

Suppose $R^n$ is symmetric and let $(a,b) \in R^{n+1}$. Then there is $c$ with $(a,c) \in R$ and $(c,b) \in R^n$. By symmetry of $R$, $(c,a) \in R$. By symmetry of $R^n$, $(b,c) \in R^n$. Hence $(b,a) \in R^n \circ R = R^{n+1}$. So $R^{n+1}$ is symmetric, completing the induction.

Equivalently, any path of length $n$ from $a$ to $b$ can be reversed edge by edge, using symmetry at every step, to give a path of length $n$ from $b$ to $a$.