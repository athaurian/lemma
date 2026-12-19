---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q88"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 88
question_label: "Exercise 29"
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
  - kind: section
    label: "Table 10"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 611
    excerpt: >-
      TABLE 10 Parts_inventory. Columns Part_number, Project, Quantity, Color_code. Rows: (1001, 1, 14, 8), (1092,
      1, 2, 2), (1101, 3, 1, 1), (3477, 2, 25, 2), (4975, 3, 6, 2), (6984, 4, 10, 1), (9048, 4, 12, 2), (9191, 2,
      80, 4).
has_diagram: false
has_illegible: false
---

## Problem

29. a) What are the operations that correspond to the query expressed using this SQL statement?

$$
\begin{gathered}
\texttt{SELECT Supplier, Project}\\
\texttt{FROM Part\_needs, Parts\_inventory}\\
\texttt{WHERE Quantity} \le 10
\end{gathered}
$$

b) What is the output of this query given the databases in Tables 9 and 10 as input?

## Hint

Two tables in the FROM clause are joined on their shared fields, then the WHERE and SELECT clauses apply a selection and a projection.

## Solution

a) In the relational model of this section, FROM Part_needs, Parts_inventory forms the join $J_2$ of the two relations, which share the fields Part_number and Project. The WHERE clause applies the selection $\sigma_C$ with $C$: $\text{Quantity} \le 10$, and the SELECT clause applies the projection $P_{1,3}$ onto (Supplier, Project). The query is
$$P_{1,3}(\sigma_C(J_2(\text{Part\_needs}, \text{Parts\_inventory}))).$$

b) The joined 5-tuples with Quantity at most 10 are $(23, 1092, 1, 2, 2)$, $(23, 1101, 3, 1, 1)$, $(31, 4975, 3, 6, 2)$, and $(32, 6984, 4, 10, 1)$. Projecting onto (Supplier, Project) gives $(23, 1)$, $(23, 3)$, $(31, 3)$, and $(32, 4)$.
