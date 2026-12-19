---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q79"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 79
question_label: "Exercise 20"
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

20. Show that if $C_1$ and $C_2$ are conditions that elements of the $n$-ary relation $R$ may satisfy, then $\sigma_{C_1 \wedge C_2}(R) = \sigma_{C_1}(\sigma_{C_2}(R))$.

## Hint

Unfold the definition of the selection operator on both sides and compare the resulting membership conditions.

## Solution

For any $n$-tuple $x$,
$$
\begin{gathered}
x \in \sigma_{C_1 \wedge C_2}(R) \iff x \in R \text{ and } (C_1(x) \wedge C_2(x))\\
\iff (x \in R \text{ and } C_2(x)) \text{ and } C_1(x)\\
\iff x \in \sigma_{C_2}(R) \text{ and } C_1(x)\\
\iff x \in \sigma_{C_1}(\sigma_{C_2}(R)).
\end{gathered}
$$
Each step uses only the definition of selection and the associativity of conjunction. Since the two relations contain exactly the same $n$-tuples, they are equal.
