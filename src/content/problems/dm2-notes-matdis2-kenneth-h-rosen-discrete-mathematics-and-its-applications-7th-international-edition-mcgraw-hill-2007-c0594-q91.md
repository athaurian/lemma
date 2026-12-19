---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q91"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 91
question_label: "Exercise 32"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 611 / book p. 590)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

32. Show that an $n$-ary relation with a primary key can be thought of as the graph of a function that maps values of the primary key to $(n - 1)$-tuples formed from values of the other domains.

## Hint

A primary key gives at most one tuple for each of its values, which is exactly the uniqueness a function requires.

## Solution

Suppose $R$ is an $n$-ary relation on $A_1 \times A_2 \times \cdots \times A_n$ and that one of its domains is a primary key. Reorder the components if necessary so that the primary key is $A_1$, the argument being the same for any other domain.

Because $A_1$ is a primary key, no two $n$-tuples in $R$ have the same first component. Hence for each $a \in A_1$ at most one tuple $(a, a_2, \ldots, a_n)$ lies in $R$. Define
$$\operatorname{dom} f = \{a \in A_1 \mid (a, a_2, \ldots, a_n) \in R \text{ for at least one } (a_2, \ldots, a_n)\}$$
and $f(a) = (a_2, \ldots, a_n)$ for that unique tuple. The definition is unambiguous exactly because $A_1$ is a primary key.

The graph of $f$ is $\{(a, f(a)) \mid a \in \operatorname{dom} f\}$, which equals $R$: every tuple of $R$ is $(a, f(a))$ for its first component $a$, and every $(a, f(a))$ lies in $R$ by the definition of $f$. Reordering the components back shows that $R$ is the graph of a function from primary-key values to $(n - 1)$-tuples of values of the other domains.
