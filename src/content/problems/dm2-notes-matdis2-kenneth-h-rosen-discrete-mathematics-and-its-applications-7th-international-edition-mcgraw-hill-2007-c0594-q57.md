---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q57
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 57
question_label: Exercise 57
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 604 / book p. 583)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q59
---

## Problem

Let $R$ be a reflexive relation on a set $A$. Show that $R^n$ is reflexive for all positive integers $n$.

## Hint

A loop $(a,a)$ can be repeated any number of times in a path. Use induction on $n$.

## Solution

Induction on $n$. For $n = 1$, $R^1 = R$ is reflexive by hypothesis.

Suppose $R^n$ is reflexive. For any $a \in A$, $(a,a) \in R^n$ and $(a,a) \in R$, so by the definition of composition $(a,a) \in R^n \circ R = R^{n+1}$. Hence $R^{n+1}$ is reflexive, completing the induction.