---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q67"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 67
question_label: "9.6 #67"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q67.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 654 / book p. 633)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

67. Find an ordering of the tasks of a software project if the Hasse diagram for the tasks of the project is as shown.

![Hasse diagram of Exercise 67: a chain from Determine user needs to Completion, with Write functional requirements branching to Set up test sites, and modules A, B, C between Develop system requirements and Integrate modules](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q67-fig1.svg)

## Hint

Read the prerequisites from the bottom up and then run a topological sort. Set up test sites must precede Develop module C and $\beta$ test, and Write documentation must precede $\alpha$ test.

## Solution

The precedence constraints read from the diagram are: Determine user needs $\prec$ Write functional requirements $\prec$ Develop system requirements. Write functional requirements $\prec$ Set up test sites. Develop system requirements $\prec$ Write documentation, Develop module A, Develop module B, Develop module C. Set up test sites $\prec$ Develop module C. Set up test sites $\prec \beta$ test. Develop module A, Develop module B, Develop module C $\prec$ Integrate modules. Write documentation $\prec \alpha$ test. Integrate modules $\prec \alpha$ test $\prec \beta$ test $\prec$ Completion.

One valid ordering is:

$$\text{Determine user needs} \prec \text{Write functional requirements} \prec \text{Set up test sites} \prec \text{Develop system requirements} \prec \text{Develop module A} \prec \text{Develop module B} \prec \text{Develop module C} \prec \text{Write documentation} \prec \text{Integrate modules} \prec \alpha \text{ test} \prec \beta \text{ test} \prec \text{Completion}.$$

Every task appears after all tasks below it in the diagram.

## Answer

Determine user needs, Write functional requirements, Set up test sites, Develop system requirements, Develop module A, Develop module B, Develop module C, Write documentation, Integrate modules, $\alpha$ test, $\beta$ test, Completion
