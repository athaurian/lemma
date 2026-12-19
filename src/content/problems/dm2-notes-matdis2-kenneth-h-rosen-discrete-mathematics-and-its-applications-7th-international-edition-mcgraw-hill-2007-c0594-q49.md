---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q49"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 49
question_label: "Exercise 49"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 604 / book p. 583)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the error in the "proof" of the following "theorem."

"Theorem": Let $R$ be a relation on a set $A$ that is symmetric and transitive. Then $R$ is reflexive.

"Proof": Let $a \in A$. Take an element $b \in A$ such that $(a,b) \in R$. Because $R$ is symmetric, we also have $(b,a) \in R$. Now using the transitive property, we can conclude that $(a,a) \in R$ because $(a,b) \in R$ and $(b,a) \in R$.

## Hint

Look at the sentence "Take an element $b \in A$ such that $(a,b) \in R$." Can it always be done?

## Solution

The error is the unproved assumption that for every $a \in A$ there exists $b$ with $(a,b) \in R$. If $a$ is not the first element of any pair of $R$, no such $b$ exists and the argument cannot even start.

The "theorem" is false. Take $A = \{1,2\}$ and $R = \emptyset$. Then $R$ is symmetric and transitive (vacuously), but not reflexive, since $(1,1) \notin R$.