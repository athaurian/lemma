---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q031"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 31
question_label: "31"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 156)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

31. What is the Cartesian product $A \times B \times C$, where $A$ is the set of all airlines and $B$ and $C$ are both the set of all cities in the United States? Give an example of how this Cartesian product can be used.

## Hint

An element of $A \times B \times C$ is a triple (airline, city, city) - the first city is the departure point and the second the destination.

## Solution

$A \times B \times C = \boxed{\{(a, b, c) \mid a \text{ is an airline and } b, c \text{ are US cities}\}}$: all ordered triples consisting of an airline and an origin city and a destination city.

Example of use: the triple $(a, b, c)$ can record that airline $a$ operates a (direct) flight from city $b$ to city $c$. A route database is then a subset of $A \times B \times C$, and it can be queried, for instance, for all airlines flying out of a given city.
