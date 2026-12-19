---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q82"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 82
question_label: "Exercise 23"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 611 / book p. 590)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

23. Show that if $C$ is a condition that elements of the $n$-ary relations $R$ and $S$ may satisfy, then $\sigma_C(R \cap S) = \sigma_C(R) \cap \sigma_C(S)$.

## Hint

Use the definition of intersection and regroup the three conjuncts.

## Solution

For any $n$-tuple $x$,
$$
\begin{gathered}
x \in \sigma_C(R \cap S) \iff x \in R \cap S \text{ and } C(x)\\
\iff x \in R \text{ and } x \in S \text{ and } C(x)\\
\iff (x \in R \text{ and } C(x)) \text{ and } (x \in S \text{ and } C(x))\\
\iff x \in \sigma_C(R) \text{ and } x \in \sigma_C(S)\\
\iff x \in \sigma_C(R) \cap \sigma_C(S).
\end{gathered}
$$
Each step is a logical equivalence, so the two relations are equal.
