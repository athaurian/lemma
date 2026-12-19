---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q49"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 49
question_label: "Exercise 49"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 534)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that $a_{n-2} = a_n - 2\nabla a_n + \nabla^2 a_n$.

## Hint

Apply Exercise 48 twice, using $\nabla^2 a_n = \nabla a_n - \nabla a_{n-1}$.

## Solution

From Exercise 48, $a_{n-1} = a_n - \nabla a_n$ and $a_{n-2} = a_{n-1} - \nabla a_{n-1}$. Hence
$$a_{n-2} = a_n - \nabla a_n - \nabla a_{n-1} = a_n - \nabla a_n - (\nabla a_n - \nabla^2 a_n) = a_n - 2\nabla a_n + \nabla^2 a_n.$$
