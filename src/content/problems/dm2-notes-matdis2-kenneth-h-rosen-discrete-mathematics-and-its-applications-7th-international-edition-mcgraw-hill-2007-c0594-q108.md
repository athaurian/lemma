---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q108"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 108
question_label: "Exercise 17"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 618 / book p. 597)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be a relation on a set $A$ with $n$ elements. If there are $k$ nonzero entries in $M_R$, the matrix representing $R$, how many nonzero entries are there in $M_{\overline{R}}$, the matrix representing $\overline{R}$, the complement of $R$?

## Hint

The complement flips every entry, so a nonzero entry appears exactly where the original matrix has a zero.

## Solution

$M_R$ is an $n \times n$ matrix with $n^2$ entries, of which $k$ are nonzero and $n^2 - k$ are zero. Since $(a, b) \in \overline{R}$ exactly when $(a, b) \notin R$, every zero of $M_R$ becomes a nonzero entry of $M_{\overline{R}}$ and every nonzero entry becomes zero. Therefore $M_{\overline{R}}$ has $n^2 - k$ nonzero entries.
