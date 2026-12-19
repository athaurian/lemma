---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q66"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 66
question_label: "9.6 #66"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q66.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 654 / book p. 633)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

66. Schedule the tasks needed to build a house, by specifying their order, if the Hasse diagram representing these tasks is as shown in the figure.

![Hasse diagram of Exercise 66: a chain from Foundation up to Exterior siding, then branching through Plumbing, Wiring, Exterior painting, Flooring, Wall-board, Carpening, Interior painting, Interior fixtures, Exterior fixtures, and ending at Completion](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q66-fig1.svg)

## Hint

A schedule is a topological sort of the task poset. Repeatedly pick a task with no unfinished prerequisite, and remember that the chain Foundation, Framing, Roof, Exterior siding must come first.

## Solution

The precedence constraints read from the diagram are: Foundation $\prec$ Framing $\prec$ Roof $\prec$ Exterior siding. Exterior siding $\prec$ Plumbing, Wiring, Exterior painting. Plumbing $\prec$ Flooring $\prec$ Carpening. Plumbing $\prec$ Wall-board. Wiring $\prec$ Wall-board. Wall-board $\prec$ Interior painting. Flooring $\prec$ Interior painting. Interior painting $\prec$ Interior fixtures. Exterior painting $\prec$ Exterior fixtures. Carpening, Interior fixtures, Exterior fixtures $\prec$ Completion.

One valid schedule is:

$$\text{Foundation} \prec \text{Framing} \prec \text{Roof} \prec \text{Exterior siding} \prec \text{Plumbing} \prec \text{Wiring} \prec \text{Wall-board} \prec \text{Flooring} \prec \text{Interior painting} \prec \text{Exterior painting} \prec \text{Carpening} \prec \text{Interior fixtures} \prec \text{Exterior fixtures} \prec \text{Completion}.$$

Every task appears after all tasks below it in the diagram, so the schedule is compatible with the partial order.

## Answer

Foundation, Framing, Roof, Exterior siding, Plumbing, Wiring, Wall-board, Flooring, Interior painting, Exterior painting, Carpening, Interior fixtures, Exterior fixtures, Completion
