---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q136"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 136
question_label: "Exercise 9"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 627 / book p. 606)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: "Exercise 5"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q132"
  - kind: problem
    label: "Exercise 6"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q133"
  - kind: problem
    label: "Exercise 7"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q134"
---

## Problem

Find the directed graphs of the symmetric closures of the relations with directed graphs shown in Exercises 5-7.

## Hint

The symmetric closure of $R$ is $R \cup R^{-1}$: add the reverse of every arrow that is not already present.

## Solution

- Exercise 5: $R = \{(a,b), (b,a), (a,c), (d,b), (c,d), (d,c)\}$. Missing reverses: $(c,a)$ and $(b,d)$. The symmetric closure is $a \leftrightarrow b$, $a \leftrightarrow c$, $b \leftrightarrow d$, $c \leftrightarrow d$.
- Exercise 6: $R = \{(a,a), (a,b), (c,a), (c,b)\}$. Missing reverses: $(b,a)$, $(a,c)$, $(b,c)$. The symmetric closure is $a \leftrightarrow b$, $a \leftrightarrow c$, $b \leftrightarrow c$, plus the loop at $a$.
- Exercise 7: $R = \{(a,b), (b,a), (a,c), (c,a), (b,d), (d,b), (a,d)\}$. Missing reverse: $(d,a)$. The symmetric closure is $a \leftrightarrow b$, $a \leftrightarrow c$, $b \leftrightarrow d$, $a \leftrightarrow d$.