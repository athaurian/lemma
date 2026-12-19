---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q91"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 91
question_label: "Supp. #24"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 657 / book p. 636)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

24. Show that the transitive closure of the symmetric closure of the reflexive closure of a relation $R$ is the smallest equivalence relation that contains $R$.

## Hint

The relation $E = t(s(r(R)))$ is reflexive, symmetric, and transitive, and it contains $R$. Every equivalence relation containing $R$ must contain $E$, because it is closed under each of the three operations.

## Solution

Let $E = t(s(r(R)))$.

$E$ is an equivalence relation. It is reflexive because $r(R) \subseteq s(r(R)) \subseteq E$ contains the diagonal. It is symmetric: $s(r(R))$ is symmetric, and the transitive closure of a symmetric relation is symmetric. It is transitive by construction.

$E$ contains $R$, since $R \subseteq r(R) \subseteq s(r(R)) \subseteq E$.

Finally, let $T$ be any equivalence relation with $R \subseteq T$. Since $T$ is reflexive, $r(R) \subseteq T$. Since $T$ is symmetric, $s(r(R)) \subseteq T$. Since $T$ is transitive, $t(s(r(R))) \subseteq T$, that is, $E \subseteq T$. Hence $E$ is the smallest equivalence relation containing $R$.
