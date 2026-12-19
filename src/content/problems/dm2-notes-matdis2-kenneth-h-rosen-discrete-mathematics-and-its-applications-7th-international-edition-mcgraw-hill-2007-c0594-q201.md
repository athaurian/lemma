---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q201"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 201
question_label: "Exercise 39"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 637 / book p. 616)"
references:
  - kind: problem
    label: "Exercise 15"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q177"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

a) What is the equivalence class of $(1, 2)$ with respect to the equivalence relation in Exercise 15?

b) Give an interpretation of the equivalence classes for the equivalence relation in Exercise 15. [Hint: Look at the difference $a - b$ corresponding to $(a, b)$.]

## Hint

In Exercise 15, $(a, b)$ is related to $(c, d)$ exactly when $a - b = c - d$.

## Solution

a) The class of $(1, 2)$ is
$$\{(c, d) : c - d = 1 - 2 = -1\} = \{(a, a + 1) : a \in \mathbb{Z}^+\}.$$

b) Each class consists of all ordered pairs with a fixed value of $a - b$. In the grid $\mathbb{Z}^+ \times \mathbb{Z}^+$ a class is exactly the set of lattice points on one line of slope 1, namely $b = a - (a - b)$. So the classes correspond to the possible differences $a - b$, each realized as one diagonal ray.
