---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q83"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 83
question_label: "Exercise 24"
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

24. Show that if $C$ is a condition that elements of the $n$-ary relations $R$ and $S$ may satisfy, then $\sigma_C(R - S) = \sigma_C(R) - \sigma_C(S)$.

## Hint

Use $x \in R - S$ if and only if $x \in R$ and $x \notin S$, then regroup the conjuncts.

## Solution

For any $n$-tuple $x$,
$$
\begin{gathered}
x \in \sigma_C(R - S) \iff x \in R - S \text{ and } C(x)\\
\iff x \in R \text{ and } x \notin S \text{ and } C(x)\\
\iff (x \in R \text{ and } C(x)) \text{ and } \lnot (x \in S \text{ and } C(x))\\
\iff x \in \sigma_C(R) \text{ and } x \notin \sigma_C(S)\\
\iff x \in \sigma_C(R) - \sigma_C(S).
\end{gathered}
$$
The third equivalence is valid because, with $C(x)$ already assumed, $x \notin S$ is equivalent to $\lnot (x \in S \wedge C(x))$. Hence the two relations are equal.
