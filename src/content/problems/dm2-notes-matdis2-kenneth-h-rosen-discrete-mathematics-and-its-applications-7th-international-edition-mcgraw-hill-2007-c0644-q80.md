---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q80"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 80
question_label: "Supp. #13"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 656 / book p. 635)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

13. Show that the reflexive closure of the symmetric closure of a relation is the same as the symmetric closure of its reflexive closure.

## Hint

Write each closure as a union: the symmetric closure adds the inverse relation and the reflexive closure adds the diagonal.

## Solution

Let $R$ be a relation on $A$, let $R^{-1} = \{(b, a) \mid (a, b) \in R\}$, and let $\Delta = \{(a, a) \mid a \in A\}$.

Reflexive closure of the symmetric closure:

$$r(s(R)) = (R \cup R^{-1}) \cup \Delta = R \cup R^{-1} \cup \Delta.$$

Symmetric closure of the reflexive closure:

$$s(r(R)) = (R \cup \Delta) \cup (R \cup \Delta)^{-1} = R \cup \Delta \cup R^{-1} \cup \Delta^{-1} = R \cup R^{-1} \cup \Delta,$$

since $\Delta^{-1} = \Delta$. The two relations are equal.
