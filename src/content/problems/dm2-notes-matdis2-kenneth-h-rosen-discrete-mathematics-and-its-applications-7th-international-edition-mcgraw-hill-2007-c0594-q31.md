---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q31"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 31
question_label: "Exercise 31"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 603 / book p. 582)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be the set of students at your school and $B$ the set of books in the school library. Let $R_1$ and $R_2$ be the relations consisting of all ordered pairs $(a,b)$, where student $a$ is required to read book $b$ in a course, and where student $a$ has read book $b$, respectively. Describe the ordered pairs in each of these relations.

a) $R_1 \cup R_2$
b) $R_1 \cap R_2$
c) $R_1 \oplus R_2$
d) $R_1 - R_2$
e) $R_2 - R_1$

## Hint

Translate each set operation into the corresponding logical combination of "is required to read" and "has read".

## Solution

a) $R_1 \cup R_2$: pairs $(a,b)$ where student $a$ is required to read book $b$ or has read it (possibly both).

b) $R_1 \cap R_2$: pairs $(a,b)$ where $a$ is required to read $b$ and has read it.

c) $R_1 \oplus R_2$: pairs $(a,b)$ where exactly one holds: $a$ is required to read $b$ but has not read it, or has read it but is not required to.

d) $R_1 - R_2$: pairs $(a,b)$ where $a$ is required to read $b$ but has not read it.

e) $R_2 - R_1$: pairs $(a,b)$ where $a$ has read $b$ but is not required to.