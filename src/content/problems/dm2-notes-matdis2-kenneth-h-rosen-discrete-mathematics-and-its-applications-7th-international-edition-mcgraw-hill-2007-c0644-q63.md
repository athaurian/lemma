---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q63"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 63
question_label: "9.6 #63"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q63.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

63. Find all compatible total orderings for the poset $(\{1, 2, 4, 5, 12, 20\}, \mid)$ from Example 26.

## Hint

The covering relation is $1 \prec 2$, $1 \prec 5$, $2 \prec 4$, $4 \prec 12$, $4 \prec 20$, $5 \prec 20$. Build the orderings by repeatedly choosing a minimal element, keeping 4 after 2 and keeping 20 after both 4 and 5.

## Solution

The seven compatible total orderings are:

$$
\begin{gathered}
1, 2, 4, 5, 12, 20 \\
1, 2, 4, 5, 20, 12 \\
1, 2, 4, 12, 5, 20 \\
1, 2, 5, 4, 12, 20 \\
1, 2, 5, 4, 20, 12 \\
1, 5, 2, 4, 12, 20 \\
1, 5, 2, 4, 20, 12
\end{gathered}
$$

Each ordering starts with 1, puts 20 after both 4 and 5, and puts 12 after 4.
