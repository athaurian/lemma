---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q94"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 94
question_label: "Supp. #27"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q94.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 658 / book p. 637)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

27. Schedule the tasks needed to cook a Chinese meal by specifying their order, if the Hasse diagram representing these tasks is as shown here.

![Hasse diagram of Supplementary Exercise 27: fourteen cooking tasks from Find recipe at the bottom up to Serve at the top](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q94-fig1.svg)

## Hint

A schedule is a topological sort of the task poset. Start with the tasks that have no prerequisites (Find recipe) and repeatedly take a task whose prerequisites are already scheduled.

## Solution

The precedence constraints from the diagram are: Find recipe $\prec$ Buy groceries and Buy seafood. Buy groceries $\prec$ Steam rice, Wash vegetables, Cut ginger and garlic. Wash vegetables $\prec$ Chop water chestnuts and Make garnishes. Buy seafood $\prec$ Wash shellfish and Clean fish. Clean fish $\prec$ Cut fish. Chop water chestnuts, Wash shellfish, Cut ginger and garlic, Cut fish $\prec$ Cook in wok. Make garnishes and Cook in wok $\prec$ Arrange on platters. Steam rice and Arrange on platters $\prec$ Serve.

One valid schedule is:

$$\text{Find recipe} \prec \text{Buy groceries} \prec \text{Buy seafood} \prec \text{Steam rice} \prec \text{Wash vegetables} \prec \text{Chop water chestnuts} \prec \text{Make garnishes} \prec \text{Cut ginger and garlic} \prec \text{Clean fish} \prec \text{Wash shellfish} \prec \text{Cut fish} \prec \text{Cook in wok} \prec \text{Arrange on platters} \prec \text{Serve}.$$

Every task appears after all tasks below it in the diagram.

## Answer

Find recipe, Buy groceries, Buy seafood, Steam rice, Wash vegetables, Chop water chestnuts, Make garnishes, Cut ginger and garlic, Clean fish, Wash shellfish, Cut fish, Cook in wok, Arrange on platters, Serve
