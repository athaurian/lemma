---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q75"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 75
question_label: "Supp. #8"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 656 / book p. 635)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

8. Suppose that $R$ is a symmetric relation on a set $A$. Is $\overline{R}$ also symmetric?

## Hint

$\overline{R}$ contains exactly the pairs missing from $R$. If the reverse of a missing pair were present in $R$, symmetry of $R$ would put the original pair there too.

## Solution

Yes. Let $(a, b) \in \overline{R}$, so $(a, b) \notin R$. If $(b, a)$ were in $R$, symmetry of $R$ would give $(a, b) \in R$, a contradiction. Hence $(b, a) \notin R$, that is, $(b, a) \in \overline{R}$.
