---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q137"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 137
question_label: "Exercise 10"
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
references:
  - kind: example
    label: "Example 2"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 619
    excerpt: 'What is the symmetric closure of the relation $R = \{(a, b) \mid a > b\}$ on the set of positive integers? Solution: The symmetric closure of $R$ is the relation $R \cup R^{-1} = \{(a, b) \mid a > b\} \cup \{(b, a) \mid a > b\} = \{(a, b) \mid a \neq b\}$.'
has_diagram: false
has_illegible: false
---

## Problem

Find the smallest relation containing the relation in Example 2 that is both reflexive and symmetric.

## Hint

The smallest relation with a list of properties is the closure under them: combine the symmetric closure from Example 2 with the reflexive closure.

## Solution

In Example 2, $R = \{(a, b) \mid a > b\}$ on the positive integers and its symmetric closure is $R \cup R^{-1} = \{(a, b) \mid a \neq b\}$. Any relation containing $R$ that is both symmetric and reflexive must contain $R^{-1}$ (symmetry) and every pair $(a, a)$ (reflexivity), so it must contain

$$\{(a, b) \mid a \neq b\} \cup \{(a, a) \mid a \in \mathbb{Z}^{+}\} = \{(a, b) \mid a, b \in \mathbb{Z}^{+}\} = \mathbb{Z}^{+} \times \mathbb{Z}^{+}.$$

The universal relation $\mathbb{Z}^{+} \times \mathbb{Z}^{+}$ is itself reflexive and symmetric, which means it is the smallest such relation.
