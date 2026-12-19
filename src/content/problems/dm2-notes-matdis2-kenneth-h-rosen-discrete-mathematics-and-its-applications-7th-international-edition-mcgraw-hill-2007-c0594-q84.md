---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q84"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 84
question_label: "Exercise 25"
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

25. Show that if $R$ and $S$ are both $n$-ary relations, then $\Pi_{i_1, i_2, \ldots, i_m}(R \cup S) = \Pi_{i_1, i_2, \ldots, i_m}(R) \cup \Pi_{i_1, i_2, \ldots, i_m}(S)$.

## Hint

An $m$-tuple is in the projection of $R \cup S$ exactly when it is the projection of a tuple of $R$ or of a tuple of $S$.

## Solution

Write $\Pi$ for $\Pi_{i_1, i_2, \ldots, i_m}$ and let $t$ be an $m$-tuple. Then
$$
\begin{gathered}
t \in \Pi(R \cup S) \iff \exists u \in R \cup S \text{ with } \Pi(u) = t\\
\iff (\exists u \in R \text{ with } \Pi(u) = t) \text{ or } (\exists u \in S \text{ with } \Pi(u) = t)\\
\iff t \in \Pi(R) \text{ or } t \in \Pi(S)\\
\iff t \in \Pi(R) \cup \Pi(S).
\end{gathered}
$$
The second equivalence is valid because $u \in R \cup S$ means $u \in R$ or $u \in S$. Hence the two relations are equal.
