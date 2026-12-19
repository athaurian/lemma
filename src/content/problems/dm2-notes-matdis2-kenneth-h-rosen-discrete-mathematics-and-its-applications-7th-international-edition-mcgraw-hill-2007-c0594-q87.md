---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q87"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 87
question_label: "Exercise 28"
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
references:
  - kind: section
    label: "Table 9"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 611
    excerpt: >-
      TABLE 9 Part_needs. Columns Supplier, Part_number, Project. Rows: (23, 1092, 1), (23, 1101, 3), (23, 9048, 4),
      (31, 4975, 3), (31, 3477, 2), (32, 6984, 4), (32, 9191, 2), (33, 1001, 1).
has_diagram: false
has_illegible: false
---

## Problem

28. a) What are the operations that correspond to the query expressed using this SQL statement?

$$
\begin{gathered}
\texttt{SELECT Supplier}\\
\texttt{FROM Part\_needs}\\
\texttt{WHERE } 1000 \le \texttt{Part\_number} \le 5000
\end{gathered}
$$

b) What is the output of this query given the database in Table 9 as input?

## Hint

The WHERE clause is a selection and the SELECT clause is a projection, and the two are applied in that order.

## Solution

a) The WHERE clause applies the selection $\sigma_C$ with $C$: $1000 \le \text{Part\_number} \le 5000$ to the relation Part_needs, and the SELECT clause applies the projection $P_1$ onto Supplier. Hence the query is
$$P_1(\sigma_C(\text{Part\_needs})).$$

b) The rows of Table 9 satisfying $C$ are $(23, 1092, 1)$, $(23, 1101, 3)$, $(31, 4975, 3)$, $(31, 3477, 2)$, and $(33, 1001, 1)$. Projecting onto Supplier gives the values 23, 23, 31, 31, 33, that is, the relation $\{23, 31, 33\}$.
