---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q81"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 81
question_label: "Exercise 22"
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

22. Show that if $C$ is a condition that elements of the $n$-ary relations $R$ and $S$ may satisfy, then $\sigma_C(R \cup S) = \sigma_C(R) \cup \sigma_C(S)$.

## Hint

Use the definition of union and the fact that conjunction distributes over disjunction.

## Solution

For any $n$-tuple $x$,
$$
\begin{gathered}
x \in \sigma_C(R \cup S) \iff x \in R \cup S \text{ and } C(x)\\
\iff (x \in R \text{ or } x \in S) \text{ and } C(x)\\
\iff (x \in R \text{ and } C(x)) \text{ or } (x \in S \text{ and } C(x))\\
\iff x \in \sigma_C(R) \text{ or } x \in \sigma_C(S)\\
\iff x \in \sigma_C(R) \cup \sigma_C(S).
\end{gathered}
$$
The third equivalence is the distributivity of conjunction over disjunction. Hence the two relations are equal.
