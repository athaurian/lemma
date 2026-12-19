---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q77"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 77
question_label: "Supp. #10"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 656 / book p. 635)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

10. A relation $R$ is called **circular** if $aRb$ and $bRc$ imply that $cRa$. Show that $R$ is reflexive and circular if and only if it is an equivalence relation.

## Hint

From reflexivity and circularity, derive symmetry by taking $c = b$, then transitivity by adding a symmetry step. Conversely, an equivalence relation is circular because transitivity gives $aRc$ and symmetry turns it into $cRa$.

## Solution

$(\Rightarrow)$ Suppose $R$ is reflexive and circular. It is symmetric: if $aRb$, then $bRb$ by reflexivity, and circularity applied to $aRb$ and $bRb$ gives $bRa$. It is transitive: if $aRb$ and $bRc$, circularity gives $cRa$, and symmetry gives $aRc$. Hence $R$ is an equivalence relation.

$(\Leftarrow)$ An equivalence relation is reflexive. It is circular: if $aRb$ and $bRc$, transitivity gives $aRc$, and symmetry gives $cRa$.
