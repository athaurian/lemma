---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q80"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 80
question_label: "Exercise 21"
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

21. Show that if $C_1$ and $C_2$ are conditions that elements of the $n$-ary relation $R$ may satisfy, then $\sigma_{C_1}(\sigma_{C_2}(R)) = \sigma_{C_2}(\sigma_{C_1}(R))$.

## Hint

Both sides keep exactly the tuples that satisfy $C_1$ and $C_2$ at the same time.

## Solution

An $n$-tuple $x$ belongs to $\sigma_{C_1}(\sigma_{C_2}(R))$ exactly when $x \in R$ and both $C_1(x)$ and $C_2(x)$ are true, since selection is applied twice. The condition "$C_1(x)$ and $C_2(x)$" is the same as "$C_2(x)$ and $C_1(x)$", so $x$ also belongs to $\sigma_{C_2}(\sigma_{C_1}(R))$. Hence the two relations contain exactly the same tuples and are equal.
